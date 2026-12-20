# Welcome

> [!IMPORTANT]
> **This is a simulation.** The terminal on the right is a scripted, in-browser
> simulator — it does **not** run Docker, download images, or start databases.
> Outputs are modelled on real Docker Engine output, but IDs, sizes and times
> are illustrative.

## Learning objective

By the end of this lab you will be able to explain the difference between an
**image** and a **container**, and you will have:

- pulled a specific, **tagged** version of an image,
- looked at the read-only **layers** an image is made of,
- run **two independent containers** from the same image.

## Key ideas

- An **image** is a read-only template with everything needed to run an
  application. It is built from a Dockerfile, and each instruction in the
  Dockerfile creates a **layer**.
- A **container** is a runnable instance of an image. Docker adds a thin
  writable layer on top of the image for each container, so many containers can
  share one image without affecting each other.

Type `help` in the terminal to see the commands this simulation supports.

## Want the real thing?

This lab is the simulated companion to the hands-on Labspace chapters
[What is a container](https://www.dockerworkshop.com/lab1/what-is-a-container/)
(the *Images* and *Containers* sections) and
[Running Postgres Containers](https://www.dockerworkshop.com/lab1/postgres/).
