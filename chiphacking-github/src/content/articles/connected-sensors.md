---
title: "Where sensor readings travel"
category: "Wireless & IoT"
description: "Trace an environmental reading from a local sensor to a remote display."
order: 5
status: "draft"
art: "wave"
---

## A reading has a history

A desk sensor samples room temperature at noon. Its screen shows a value immediately. A gateway forwards a summary five minutes later, and a dashboard displays an hourly average. The three screens can disagree even when every part works as designed.

## Name each transformation

Draw four columns for the sensor, local controller, gateway and application. At each boundary note the units, time source and whether the value is raw, rounded or averaged. Leave undocumented behavior blank.

## Ask what happens offline

When a connection drops, a display might retain an old reading, show a warning or clear its value. A timestamp beside the number gives a reader a way to tell stale data from a fresh observation.
