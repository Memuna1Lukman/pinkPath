from fastapi import FastAPI,Response
from . import models
from .database import engine
from .routes import appoint, auth, guidelines, journals, reminder, profiles, users
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()


app.include_router(auth.router)
app.include_router(users.router)
app.include_router(profiles.router)
app.include_router(reminder.router)
app.include_router(journals.router)
app.include_router(guidelines.router)
app.include_router(appoint.router)

origins=["http://localhost:5173","https://pink-path.vercel.app"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, # React Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
