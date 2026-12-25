[Home](../../README.md) · [Study guide](../../GUIDE.md)

# Closures and promises

An event handler can capture data from its surrounding scope.

## Worked example

The weather request stores the selected city before awaiting fetch. The callback uses that local value after the response arrives.

## Try it

What exception path should the UI handle?

<details><summary>Solution and interview takeaway</summary>

A rejected fetch or non-OK response should leave the existing chart usable.

</details>
