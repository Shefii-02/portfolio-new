import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Project, Stats } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class DataService {
  projects$ = new BehaviorSubject<Project[] | null>(null);
  stats$ = new BehaviorSubject<Stats | null>(null);

  constructor(private http: HttpClient) {
    this.http.get<Project[]>('assets/data/projects.json').subscribe({
      next: projects => {
        this.projects$.next(projects);
        this.stats$.next({
          totalProjects: projects.length,
          categories: projects.reduce((acc, p) => {
            acc[p.category] = (acc[p.category] || 0) + 1;
            return acc;
          }, {} as Record<string, number>)
        });
      },
      error: () => this.projects$.next([])
    });
  }

  getProject(id: string): Observable<Project | undefined> {
    return this.projects$.pipe(map(list => list?.find(p => p.id === id)));
  }
}
