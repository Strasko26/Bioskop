import { bootstrapApplication } from '@angular/platform-browser';
import { AppShellComponent } from './app/app-shell.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { MovieService } from './app/services/movie.service';
import { CartService } from './app/services/cart.service';
import { AuthService } from './app/services/auth.service';
import { UserService } from './app/services/user.service';

bootstrapApplication(AppShellComponent, {
  providers: [
    provideRouter(routes),
    MovieService,
    CartService,
    AuthService,
    UserService
  ]
}).catch(err => console.error(err));



