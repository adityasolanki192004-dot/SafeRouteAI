from fastapi import FastAPI

app = FastAPI(title="SafeRoute AI API")


@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "SafeRoute AI API"
    }
