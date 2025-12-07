from dataclasses import dataclass
from typing import List, Dict, Any

@dataclass
class Farm:
    id: int
    name: str
    location: str
    soil: str
    size: float
    crops: List[str]
    equipment: List[int]
    animals: List[str]
    costs: Dict[str, Any]
