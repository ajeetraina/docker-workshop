# A tiny project for an AI agent to work on inside a Docker Sandbox.
def greet(name: str) -> str:
    return f"Hello, {name}!"


if __name__ == "__main__":
    print(greet("sandbox"))
