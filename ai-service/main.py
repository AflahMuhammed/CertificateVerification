from fastapi import FastAPI

app = FastAPI()

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/verify-ai")
def verify_ai():
    # Stub for AI verification logic
    return {"message": "AI verification stub"}
