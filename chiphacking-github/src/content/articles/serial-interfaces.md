---
title: "UART, JTAG and SWD explained"
category: "Hardware"
description: "How to read three familiar interface names on a development board schematic."
order: 1
status: "draft"
art: "traces"
---

## Three labels, two different jobs

A development board can show a console and a debugger on the same USB cable. That makes it easy to confuse messages printed by a running program with the processor state shown in a debugger. The two views answer different questions.

A UART sends characters as a stream of bits. Sender and receiver agree on timing and framing in advance. A console is one possible use of that stream. The bytes might just as easily represent sensor readings.

## What changes with a debug interface?

JTAG originated as a standard for testing connections between components. On some processors it also carries debug traffic. Serial Wire Debug, or SWD, is a two-signal interface found on many Arm development boards. Its clock and bidirectional data line serve a different purpose from a UART’s transmit and receive lines.

## Read the drawing in layers

On a published development board schematic, distinguish the USB connector, any onboard bridge and the application processor. The connector describes the physical connection. The bridge determines which services reach the computer. The processor documentation describes the underlying interface.

A printed label establishes design intent. Whether a particular function is available depends on the board revision, configuration and software.
