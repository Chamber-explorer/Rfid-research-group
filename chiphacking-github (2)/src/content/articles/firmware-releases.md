---
title: "Reading a firmware release"
category: "Firmware"
description: "Follow a version number from release notes to the hardware it supports."
order: 3
status: "draft"
art: "layers"
---

## Start with the release boundary

Imagine a sensor sold in two board revisions. The newer revision uses a different display controller. Its release notes mention a display fix, yet the file for the original board is unchanged. Both products can share a marketing name without sharing a firmware image.

## Build a release record

Record the product name, board revision, software version and publication date as separate fields. Copy the vendor’s description of compatibility, including exclusions. Keep a link to the original notes so a second reader can check the wording.

A version such as 2.4.1 has meaning within the publisher’s own scheme. Numeric order alone cannot establish that software intended for one model replaces software on another.

## Give uncertainty its own column

If the notes say only “improved stability”, keep that phrase separate from any interpretation. A useful record ends with a precise question, such as which display revisions the fix covers.
