# CPU Scheduler Visualizer

A web app that shows how an operating system might order processes on one CPU.

**[Try it live](https://sloth-zip.github.io/cpu-scheduler/)**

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
