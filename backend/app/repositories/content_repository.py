import json
from pathlib import Path


class ContentRepository:
    def __init__(self, content_dir):
        self.content_dir = Path(content_dir)
        self._cache = {}

    def load(self, filename):
        path = self.content_dir / filename
        modified_at = path.stat().st_mtime_ns
        cached = self._cache.get(filename)
        if cached and cached[0] == modified_at:
            return cached[1]
        with path.open("r", encoding="utf-8") as content_file:
            data = json.load(content_file)
        self._cache[filename] = (modified_at, data)
        return data
