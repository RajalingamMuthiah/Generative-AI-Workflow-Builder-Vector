from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any, Dict, List

app = FastAPI()

# Allow requests from the React dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Request model ──────────────────────────────────────────────────────────

class Pipeline(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]


# ── Helpers ────────────────────────────────────────────────────────────────

def _is_dag(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> bool:
    """Return True when the directed graph defined by *nodes* and *edges*
    contains no cycles (i.e. is a Directed Acyclic Graph).

    Uses iterative DFS with three-colour marking:
      0 = white  (not yet visited)
      1 = grey   (currently on the DFS stack)
      2 = black  (fully processed)
    A back-edge — reaching a grey node — means a cycle exists.
    """
    node_ids: set = {n["id"] for n in nodes}

    # Build adjacency list (only include endpoints that exist as nodes)
    adj: Dict[str, List[str]] = {nid: [] for nid in node_ids}
    for edge in edges:
        src = edge.get("source")
        tgt = edge.get("target")
        if src in adj and tgt in node_ids:
            adj[src].append(tgt)

    color: Dict[str, int] = {nid: 0 for nid in node_ids}

    def dfs(start: str) -> bool:
        """Iterative DFS to detect cycles from *start*.  Returns False if a
        cycle is found."""
        # Stack holds (node, iterator-over-neighbours) tuples
        stack = [(start, iter(adj[start]))]
        color[start] = 1  # grey

        while stack:
            node, neighbours = stack[-1]
            try:
                neighbour = next(neighbours)
                if color[neighbour] == 1:      # back-edge → cycle
                    return False
                if color[neighbour] == 0:      # white → explore
                    color[neighbour] = 1
                    stack.append((neighbour, iter(adj[neighbour])))
            except StopIteration:
                color[node] = 2               # black → done
                stack.pop()

        return True

    for nid in node_ids:
        if color[nid] == 0:
            if not dfs(nid):
                return False

    return True


# ── Routes ─────────────────────────────────────────────────────────────────

@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    is_dag = _is_dag(pipeline.nodes, pipeline.edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag,
    }

