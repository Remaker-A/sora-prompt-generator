/**
 * 一致性跟踪器接口
 * 用于序列生成模式，后续与一致性系统集成
 */

export interface ConsistencyAnchor {
  type: 'character' | 'scene' | 'style' | 'lighting';
  key: string;
  value: string;
  priority: number; // 1-10，10为最高优先级
  mustPreserve: boolean; // 是否必须保持一致
}

export interface SegmentState {
  segmentId: string;
  timestamp: Date;
  
  // 角色状态
  characterState: {
    position: string;
    pose: string;
    expression: string;
    clothing: string;
  };

  // 场景状态
  sceneState: {
    location: string;
    timeOfDay: string;
    lighting: string;
    weather: string;
  };

  // 镜头状态
  cameraState: {
    shotType: string;
    angle: string;
    position: string;
    movement: string;
  };

  // 动作状态
  actionState: {
    currentAction: string;
    actionProgress: number; // 0-1
    nextAction?: string;
  };
}

export interface ConsistencyValidationResult {
  isConsistent: boolean;
  score: number; // 0-100
  issues: ConsistencyIssue[];
  suggestions: string[];
}

export interface ConsistencyIssue {
  type: 'character' | 'scene' | 'camera' | 'style' | 'temporal';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  affectedSegments: string[];
  suggestedFix?: string;
}

/**
 * 一致性跟踪器接口
 * 后续实现将与ConsistencyValidatorService集成
 */
export interface IConsistencyTracker {
  /**
   * 初始化跟踪器
   */
  initialize(projectId: string): Promise<void>;

  /**
   * 记录片段状态
   */
  recordSegmentState(segmentId: string, state: SegmentState): Promise<void>;

  /**
   * 获取前一片段状态
   */
  getPreviousState(currentSegmentId: string): Promise<SegmentState | null>;

  /**
   * 提取一致性锚点
   */
  extractConsistencyAnchors(state: SegmentState): ConsistencyAnchor[];

  /**
   * 验证一致性
   */
  validateConsistency(
    currentSegmentId: string,
    previousSegmentId: string
  ): Promise<ConsistencyValidationResult>;

  /**
   * 获取所有锚点
   */
  getAllAnchors(projectId: string): Promise<ConsistencyAnchor[]>;

  /**
   * 更新锚点
   */
  updateAnchor(anchor: ConsistencyAnchor): Promise<void>;

  /**
   * 清除项目数据
   */
  clear(projectId: string): Promise<void>;
}

/**
 * 一致性跟踪器的占位实现
 * 后续将替换为完整实现
 */
export class ConsistencyTrackerPlaceholder implements IConsistencyTracker {
  private states: Map<string, SegmentState> = new Map();
  private anchors: Map<string, ConsistencyAnchor[]> = new Map();

  async initialize(projectId: string): Promise<void> {
    console.log(`[ConsistencyTracker] Initialized for project: ${projectId}`);
    // TODO: 后续实现数据库初始化
  }

  async recordSegmentState(segmentId: string, state: SegmentState): Promise<void> {
    this.states.set(segmentId, state);
    console.log(`[ConsistencyTracker] Recorded state for segment: ${segmentId}`);
    // TODO: 后续实现持久化存储
  }

  async getPreviousState(currentSegmentId: string): Promise<SegmentState | null> {
    // 简单实现：返回前一个ID的状态
    const segments = Array.from(this.states.keys()).sort();
    const currentIndex = segments.indexOf(currentSegmentId);
    
    if (currentIndex > 0) {
      const previousId = segments[currentIndex - 1];
      return this.states.get(previousId) || null;
    }
    
    return null;
  }

  extractConsistencyAnchors(state: SegmentState): ConsistencyAnchor[] {
    const anchors: ConsistencyAnchor[] = [];

    // 提取角色锚点
    anchors.push({
      type: 'character',
      key: 'clothing',
      value: state.characterState.clothing,
      priority: 10,
      mustPreserve: true
    });

    // 提取场景锚点
    anchors.push({
      type: 'scene',
      key: 'location',
      value: state.sceneState.location,
      priority: 9,
      mustPreserve: true
    });

    // 提取光线锚点
    anchors.push({
      type: 'lighting',
      key: 'lighting',
      value: state.sceneState.lighting,
      priority: 7,
      mustPreserve: false
    });

    return anchors;
  }

  async validateConsistency(
    currentSegmentId: string,
    previousSegmentId: string
  ): Promise<ConsistencyValidationResult> {
    // 占位实现：总是返回高一致性
    console.log(`[ConsistencyTracker] Validating consistency between ${previousSegmentId} and ${currentSegmentId}`);
    
    return {
      isConsistent: true,
      score: 95,
      issues: [],
      suggestions: [
        'Consistency validation will be fully implemented in the next phase'
      ]
    };
  }

  async getAllAnchors(projectId: string): Promise<ConsistencyAnchor[]> {
    return this.anchors.get(projectId) || [];
  }

  async updateAnchor(anchor: ConsistencyAnchor): Promise<void> {
    console.log(`[ConsistencyTracker] Updated anchor: ${anchor.key}`);
    // TODO: 后续实现
  }

  async clear(projectId: string): Promise<void> {
    this.states.clear();
    this.anchors.delete(projectId);
    console.log(`[ConsistencyTracker] Cleared data for project: ${projectId}`);
  }
}
