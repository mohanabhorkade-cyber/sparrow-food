import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-process-slider',
  standalone: true,
  imports: [NgFor, RouterLink],
  templateUrl: './process-slider.component.html',
  styleUrls: ['./process-slider.component.scss']
})
export class ProcessSliderComponent implements OnInit, OnDestroy {
  readonly slides = [0, 1, 2, 3, 4];
  // Signals keep the view updating with or without zone.js
  readonly active = signal(0);
  readonly playing = signal(true);

  private timer?: ReturnType<typeof setInterval>;
  private startX = 0;

  ngOnInit(): void {
    if (typeof window === 'undefined') return; // server-side rendering
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.playing.set(false);
    }
    this.restartTimer();
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }

  go(index: number): void {
    this.active.set((index + this.slides.length) % this.slides.length);
    this.restartTimer();
  }

  togglePlay(): void {
    this.playing.update(v => !v);
    this.restartTimer();
  }

  touchStart(event: TouchEvent): void {
    this.startX = event.changedTouches[0].clientX;
  }

  touchEnd(event: TouchEvent): void {
    const moved = event.changedTouches[0].clientX - this.startX;
    if (Math.abs(moved) > 50) this.go(this.active() + (moved < 0 ? 1 : -1));
  }

  // 7000 ms matches the $d animation length in the SCSS
  private restartTimer(): void {
    clearInterval(this.timer);
    if (this.playing()) {
      this.timer = setInterval(() => this.go(this.active() + 1), 7000);
    }
  }
}