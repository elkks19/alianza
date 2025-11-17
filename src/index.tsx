/* @refresh reload */
import '@/styles/app.css';
import 'solid-devtools';

import { render } from 'solid-js/web';
import { Router, useLocation } from "@solidjs/router";

import type { ParentComponent } from 'solid-js';
import { children } from "solid-js";

import { authMiddleware } from './services/auth';
import Routes from './routes';

import { Toaster } from 'somoto';

const App: ParentComponent = (props) => {
	const safeChildren = children(() => props.children);
	const location = useLocation();

	authMiddleware(location.pathname);

	return (
		<div class="h-screen w-full">
      		<Toaster
				richColors
				position='top-right'
			/>
			{safeChildren()}
		</div>
	);
};

const root = document.getElementById('root');
render(
	() => (
		<Router root={App}>
			<Routes />
		</Router>
	),
	root!
);
