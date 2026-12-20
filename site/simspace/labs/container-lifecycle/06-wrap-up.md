# Wrap-up

When every page in the navigation shows a check-mark, you have completed this
simulated lab. You moved a container through every state:

| Command | Transition |
| --- | --- |
| `docker create` | → **Created** |
| `docker start` | Created / Exited → **Running** |
| `docker logs` | read the container's output in any state |
| `docker stop` | Running → **Exited** |
| `docker rm` | Created / Exited → removed (refused while Running) |
| `docker run` | create + start in one command |

## Try it for real

Everything here was simulated. On a real Docker Engine, continue with the
hands-on Labspace chapter
[Running Postgres Containers](https://www.dockerworkshop.com/lab1/postgres/),
where you'll run several PostgreSQL containers and connect to them with `psql`.

## More simulations

Back to the [Simspace lab list](#/).
