import { mount } from 'svelte';
import App from './App.svelte';
import './app.css';
import './features.css';
import './experience.css';

mount(App, { target: document.getElementById('app')! });
