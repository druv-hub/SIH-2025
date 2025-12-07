from dataclasses import dataclass

@dataclass
class Equipment:
    id: int
    name: str
    icon_url: str
    cost: int
