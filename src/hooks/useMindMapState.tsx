import { create } from "zustand";

export interface Coordinates {
  x: number;
  y: number;
}

export interface ActiveConnection {
  nodeId: string;
  handle: HandlePosition;
}

export interface ActiveNode {
  id: string;
  pointerId: number;
  initialPointer: Coordinates;
  initialPosition: Coordinates;
}

export type HandlePosition = "top" | "bottom" | "left" | "right";

export interface SegmentType {
  id: string;
  handleFromPos: HandlePosition;
  handleToPos: HandlePosition;
  from: Coordinates;
  to: Coordinates;
  midPoint?: Coordinates & { posPoint: number };
}

interface Connection {
  id: string;
  fromPoss: HandlePosition;
  toPoss: HandlePosition;
  midPoint?: Coordinates & { posPoint: number };
}

export interface Node {
  id: string;
  type: "default" | "main" | "text";
  style: {
    background?: string;
  };
  position: Coordinates;
  content: string;
  width: number;
  height: number;
  connections: Connection[];
}

interface MindMapState {
  offset: Coordinates;
  setOffset: (ns: Coordinates) => void;

  scale: number;
  setScale: (ns: number) => void;

  isPanning: boolean;
  setIsPanning: (ns: boolean) => void;

  activeConnection: ActiveConnection | null;
  setActiveConnection: (ns: ActiveConnection | null) => void;

  draftPointer: Coordinates | null;
  setDraftPointer: (ns: Coordinates | null) => void;

  selectedNode: Node | null;
  setSelectedNode: (ns: Node | null) => void;

  activeNode: ActiveNode | null;
  setActiveNode: (ns: ActiveNode | null) => void;

  nodes: Node[];

  clientToWorld: (cx: number, cy: number) => Coordinates;
  resetConnectionDraft: () => void;

  updateNode: (node: Node) => void;
  addNode: (node: Node) => void;
  findNode: (nodeId: string) => Node | null;
  removeNode: (node: Node) => void;
}

export const useMindMapState = create<MindMapState>((set, get) => {
  return {
    offset: { x: 0, y: 0 },
    setOffset: (ns) => set({ offset: ns }),

    scale: 0.5,
    setScale: (ns) => set({ scale: ns }),

    isPanning: false,
    setIsPanning: (ns) => set({ isPanning: ns }),

    activeConnection: null,
    setActiveConnection: (ns) => set({ activeConnection: ns }),

    draftPointer: null,
    setDraftPointer: (ns) => set({ draftPointer: ns }),

    selectedNode: null,
    setSelectedNode: (ns) => set({ selectedNode: ns }),

    activeNode: null,
    setActiveNode: (ns) => set({ activeNode: ns }),

    nodes: [
      {
        id: "node-1",
        style: {},
        connections: [
          {
            id: "node-2",
            fromPoss: "top",
            toPoss: "bottom",
          },
          {
            id: "node-3",
            fromPoss: "left",
            toPoss: "right",
          },
          {
            id: "node-4",
            fromPoss: "bottom",
            toPoss: "top",
          },
          {
            id: "node-5",
            fromPoss: "right",
            toPoss: "left",
          },
        ],
        content: "Neofia",
        height: 150,
        width: 450,
        position: {
          x: 1236.9003079507522,
          y: 994.211460666211,
        },
        type: "main",
      },
      {
        id: "node-2",
        style: {},
        connections: [
          {
            id: "node-6",
            fromPoss: "top",
            toPoss: "bottom",
          },
          {
            id: "node-7",
            fromPoss: "top",
            toPoss: "bottom",
          },
          {
            id: "node-8",
            fromPoss: "top",
            toPoss: "bottom",
          },
          {
            id: "0.5388838873558187",
            fromPoss: "right",
            toPoss: "left",
          },
        ],
        height: 130,
        width: 300,
        position: {
          x: 1300,
          y: 700,
        },
        content:
          "<div><h1>Mapas Mentais</h1><p>Os mapas mais versáteis da internet</p></div>",
        type: "text",
      },
      {
        id: "node-3",
        style: {},
        connections: [],
        content:
          "<div><h1>Flash cards</h1><p>Baralhos personalizados e compartilháveis</p></div>",
        height: 130,
        width: 300,
        position: {
          x: 616.0070102262507,
          y: 988.4136734460517,
        },
        type: "text",
      },
      {
        id: "node-4",
        style: {},
        connections: [
          {
            id: "0.8491621798453124",
            fromPoss: "right",
            toPoss: "left",
          },
          {
            id: "0.1099913018098444",
            fromPoss: "left",
            toPoss: "right",
          },
          {
            id: "0.5670405330517236",
            fromPoss: "bottom",
            toPoss: "top",
          },
        ],
        content:
          '<h1 style="text-align: left;"><span style="color: rgb(255, 255, 255);"><mark data-color="#005842" style="background-color: rgb(0, 88, 66); color: inherit;">Notas</mark></span></h1><p style="text-align: left;">Notas integradas com todos os conteúdos</p><p style="text-align: left;">Um local <span style="color: rgb(13, 138, 83);">ALTAMENTE </span><mark data-color="#5729BA" style="background-color: rgb(87, 41, 186); color: inherit;">PERSONALIZÁVEL</mark> para deixar todo com a sua cara</p><p style="text-align: center;"><em>Diversos </em><u>Tipos</u> de possibilidades<br>diferentes</p><p style="text-align: left;"></p>',
        height: 258,
        width: 348,
        position: {
          x: 1194.485841523667,
          y: 1320.9806319328059,
        },
        type: "text",
      },
      {
        id: "node-5",
        style: {},
        connections: [],
        content:
          "<div><h1>Banco de conhecimento</h1><p>Um lugar seguro para seu segundo cérebro</p></div>",
        height: 175,
        width: 293,
        position: {
          x: 2065.9795714476063,
          y: 1038.5056577886849,
        },
        type: "text",
      },
      {
        id: "node-6",
        style: {},
        connections: [],
        height: 60,
        width: 120,
        position: {
          x: 1350,
          y: 400,
        },
        content: "Versátil",
        type: "default",
      },
      {
        id: "node-7",
        style: {},
        connections: [],
        height: 60,
        width: 130,
        position: {
          x: 1100,
          y: 430,
        },
        content: "Simples",
        type: "default",
      },
      {
        id: "node-8",
        style: {},
        connections: [],
        height: 60,
        width: 140,
        position: {
          x: 1600,
          y: 430,
        },
        content: "Poderoso",
        type: "default",
      },
      {
        style: {},
        connections: [
          {
            id: "0.8610148332197805",
            fromPoss: "bottom",
            toPoss: "left",
          },
        ],
        content:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.\n\n",
        height: 366,
        width: 726,
        id: "0.5388838873558187",
        position: {
          x: 2053.407565784553,
          y: 450.9097345748644,
        },
        type: "default",
      },
      {
        style: {},
        connections: [],
        content:
          "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).\n\n",
        height: 356,
        width: 789,
        id: "0.8610148332197805",
        position: {
          x: 3125.4233563179314,
          y: 833.2988722290385,
        },
        type: "default",
      },
      {
        style: {},
        connections: [],
        content:
          '<h1 style="text-align: left;">Link diretos</h1><p style="text-align: left;"><a target="_blank" rel="noopener noreferrer nofollow" href="https://roadmap.sh/roadmaps">https://roadmap.sh/roadmaps</a></p>',
        height: 123,
        width: 249,
        id: "0.8491621798453124",
        position: {
          x: 1832.3733821694238,
          y: 1383.6739894307111,
        },
        type: "text",
      },
      {
        style: {},
        connections: [
          {
            id: "0.48341667630525653",
            fromPoss: "left",
            toPoss: "right",
          },
        ],
        content:
          '<h1 style="text-align: left;">Figuras</h1><h1 style="text-align: left;">→ ← » © ® ½ ≠ —</h1><p style="text-align: left;"></p>',
        height: 133,
        width: 307,
        id: "0.1099913018098444",
        position: {
          x: 681.8833167621952,
          y: 1397.8887084816695,
        },
        type: "text",
      },
      {
        style: {},
        connections: [],
        content: "- >\n< -\n>>\n(c)\n(R)\n1/2\n!=\n--",
        height: 193,
        width: 59,
        id: "0.48341667630525653",
        position: {
          x: 528.5710173271399,
          y: 1373.1078111921142,
        },
        type: "default",
      },
      {
        style: {},
        connections: [],
        content:
          '<h1 style="text-align: left;">Menções</h1><blockquote style="text-align: left;"><p style="text-align: left;">Nunca antes visto</p></blockquote><blockquote style="text-align: left;"><p style="text-align: left;">Um vida não questionada é uma vida que não vale a pena ser vivida</p></blockquote><p style="text-align: left;"></p>',
        height: 225,
        width: 252,
        id: "0.5670405330517236",
        position: {
          x: 1254.10466139784,
          y: 1737.2878426290422,
        },
        type: "text",
      },
    ],

    clientToWorld: (cx, cy) => {
      const { offset, scale } = get();

      return {
        x: (cx - offset.x) / scale,
        y: (cy - offset.y) / scale,
      };
    },

    resetConnectionDraft: () => {
      set({
        activeConnection: null,
        draftPointer: null,
      });
    },

    updateNode: (updatedNode: Node) => {
      const { nodes } = get();

      set({
        nodes: nodes.map((node) =>
          node.id === updatedNode.id ? updatedNode : node
        ),
      });
    },

    addNode: (node: Node) => {
      const { nodes } = get();
      set({ nodes: [...nodes, node] });
    },

    findNode: (nodeId) => {
      const { nodes } = get();

      const node = nodes.find((n) => n.id === nodeId);
      return node ?? null;
    },

    removeNode: (node: Node) => {
      const { nodes } = get();

      set({
        nodes: nodes.filter((n) => n.id !== node.id),
      });
    },
  };
});
