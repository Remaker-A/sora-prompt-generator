/**
 * Prompt智能构建系统类型定义
 */

// 角色维度元素
export interface CharacterAppearance {
  face: {
    age: string;
    faceShape: string;
    eyeColor: string;
    eyeShape: string;
    eyebrows: string;
    nose: string;
    mouth: string;
    skin: string;
    distinctiveFeatures: string[];
  };
  hair: {
    color: string;
    style: string;
    texture: string;
    accessories?: string;
    bangs?: string;
  };
  body: {
    height: string;
    build: string;
    posture: string;
  };
  signature: string[];
}

export interface CharacterWardrobe {
  default: ClothingSet;
  casual?: ClothingSet;
  formal?: ClothingSet;
}

export interface ClothingSet {
  top: string;
  bottom: string;
  shoes: string;
  accessories: string[];
}

export interface CharacterPersonality {
  traits: string[];
  mannerisms: string[];
  commonExpressions: string[];
}

export interface CharacterMovements {
  walking: string;
  gestures: string;
  idle: string;
}

// 场景环境维度
export interface SceneSpace {
  type: string;
  size: string;
  layout: string;
  keyObjects: string[];
  background: string;
}

export interface SceneAtmosphere {
  timeOfDay: string;
  timeSpecific: string;
  weather: {
    condition: string;
    sky: string;
    clouds?: string;
    visibility: string;
  };
  lighting: {
    primary: string;
    quality: string;
    shadows: string;
    contrast: string;
    colorTemperature: string;
  };
  ambiance: string[];
}

export interface SceneSeason {
  current: string;
  indicators: string[];
}

export interface ColorPalette {
  dominant: string[];
  accent: string[];
  mood: string;
}

// 镜头语言维度
export interface CameraSpecification {
  shotType: {
    name: string;
    description: string;
  };
  angle: {
    vertical: string;
    horizontal: string;
    tilt?: string;
  };
  movement: {
    type: string;
    speed?: string;
  };
  depthOfField: {
    focus: string;
    background: string;
    bokeh?: string;
  };
  composition: {
    rule: string;
    headroom?: string;
    leadingRoom?: string;
    balance: string;
  };
}

// 风格与情绪维度
export interface StyleAndMood {
  artStyle: {
    primary: string;
    reference: string;
    specifics: string[];
    quality: string[];
  };
  mood: {
    overall: string;
    emotional: string;
    energy: string;
    colorMood: {
      primary: string;
      secondary: string;
    };
  };
  narrative: {
    tone: string;
    pacing: string;
    theme: string;
  };
}

// 动作与表演维度
export interface ActionPerformance {
  characterActions: {
    primary: {
      action: string;
      detail: string;
      start: string;
      end: string;
    };
    secondary: {
      facial: string;
      hands: string;
      body: string;
    };
    microExpressions: string[];
  };
  interactions?: {
    type: string;
    dynamics: string;
    proximity: string;
    eyeContact: string;
    turnTaking: string;
  };
  objectInteraction?: {
    object: string;
    action: string;
    physics: string;
  };
  continuity: {
    startState: string;
    endState: string;
    keyframes: string[];
  };
}

// 时间与连续性维度
export interface TemporalContinuity {
  timeline: {
    absoluteTime?: string;
    relativeTime: string;
    duration: number;
  };
  previousSegment?: {
    id: string;
    endingFrame: {
      characterPositions: string[];
      cameraPosition: string;
      lighting: string;
      environmentState: string;
    };
  };
  stateChanges: {
    character: string;
    environment: string;
    camera: string;
  };
  endingState: {
    characterPositions: string[];
    cameraPosition: string;
    actionInProgress: string;
  };
}

// Prompt生成输入
export interface PromptInput {
  segmentId: string;
  sceneDescription: string;
  characters: string[];
  actions: string[];
  cameraAngle?: string;
  duration: number;
  stylePreferences?: Partial<StyleAndMood>;
}

// 生成的Prompt
export interface GeneratedPrompt {
  prompt: string;
  negativePrompt: string;
  metadata: {
    estimatedDuration: number;
    consistencyTags: string[];
    segments: PromptSegment[];
  };
}

export interface PromptSegment {
  type: 'character' | 'environment' | 'lighting' | 'action' | 'camera' | 'style' | 'continuity';
  content: string;
  priority: number;
}

// Prompt模板（旧版）
export interface PromptTemplate {
  coreDescription: string;
  environment: string;
  lighting: string;
  action: string;
  camera: string;
  style: string;
  continuity: string;
  negativePrompt: string;
}

// 模板变体
export type SceneType = 'dialogue' | 'action' | 'establishing' | 'emotional';

export interface TemplateVariant {
  priority: string[];
  cameraPreference: string[];
  template: string;
}

// 智能构建系统新增类型
export interface PromptStructure {
  opening: string;
  body: string;
  closing: string;
}

export interface TemplateVariable {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'array';
  required: boolean;
  description?: string;
}

export interface AdvancedPromptTemplate {
  id: string;
  name: string;
  category: string;
  structure: PromptStructure;
  variables: TemplateVariable[];
  example: string;
}

export interface PromptComponents {
  character?: Partial<CharacterAppearance>;
  scene?: {
    type: string;
    atmosphere?: Partial<SceneAtmosphere>;
  };
  camera?: Partial<CameraSpecification>;
  style?: Partial<StyleAndMood>;
  actions?: string[];
}

// 一致性验证结果
export interface ConsistencyValidation {
  valid: boolean;
  issues: ConsistencyIssue[];
  score: number;
}

export interface ConsistencyIssue {
  type: 'character' | 'scene' | 'temporal' | 'style';
  severity: 'low' | 'medium' | 'high';
  description: string;
  suggestion: string;
}

// GPT优化结果
export interface GPTOptimizationResult {
  optimizedPrompt: string;
  changes: string[];
  consistencyScore: number;
  suggestions: string[];
}
