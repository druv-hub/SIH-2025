from dataclasses import dataclass

@dataclass
class Expert:
    id: int
    name: str
    category: str
    photo: str
    description: str
