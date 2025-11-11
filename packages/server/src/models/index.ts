export { BaseModel } from './BaseModel';
export { ProjectModel, type Project, type ProjectSettings, type ProjectMetadata } from './Project';
export {
  CharacterProfileModel,
  type CharacterProfile,
} from './CharacterProfile';
export { SceneProfileModel, type SceneProfile } from './SceneProfile';
export { ScriptSegmentModel, type ScriptSegment } from './ScriptSegment';
export {
  GenerationTaskModel,
  type GenerationTask,
  type TaskStatus,
  type GenerationMode,
} from './GenerationTask';

// 导出单例实例
import ProjectModel from './Project';
import CharacterProfileModel from './CharacterProfile';
import SceneProfileModel from './SceneProfile';
import ScriptSegmentModel from './ScriptSegment';
import GenerationTaskModel from './GenerationTask';

export const models = {
  Project: ProjectModel,
  CharacterProfile: CharacterProfileModel,
  SceneProfile: SceneProfileModel,
  ScriptSegment: ScriptSegmentModel,
  GenerationTask: GenerationTaskModel,
};

export default models;
