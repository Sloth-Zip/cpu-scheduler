# CPU Scheduler Visualizer

![banner](banner.svg)

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![HTML](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)

A web app that shows how an operating system might order processes on one CPU.

**[Try it live](https://sloth-zip.github.io/cpu-scheduler/)**

[![Preview of Cpu Scheduler](https://sloth-zip.github.io/previews/cpu-scheduler.jpg)](https://sloth-zip.github.io/cpu-scheduler/)

## Features
- First Come First Served
- Shortest Job First
- Shortest Remaining Time First
- Priority (non-preemptive, lower number runs first)
- Round Robin with an adjustable quantum
- Timeline, waiting time and turnaround time

## Run it
Download the project and open `index.html` in a browser. There is nothing to install.

## How it works
`scheduler.js` moves arriving processes into a ready queue and picks the next one according to the method.
Turnaround = finish − arrival. Waiting = turnaround − burst.

## Built with
HTML, CSS and JavaScript.

## Themes

Pick violet, midnight or emerald and cream from the dots on the page. Tap empty space for a splash.
