/**
 * Prompt智能构建系统 - 核心维度元素库
 */
import { CharacterAppearance, SceneAtmosphere, CameraSpecification, StyleAndMood } from '../types/prompt';

export class ElementLibrary {
  // 角色维度元素库
  static readonly CHARACTER_ELEMENTS = {
    // 面部特征
    face: {
      age: {
        child: ['young child', 'elementary school age', 'innocent child'],
        teen: ['teenager', 'high school student', 'adolescent', 'young teen'],
        youngAdult: ['young adult', 'college age', 'early twenties'],
        adult: ['adult', 'mature', 'middle-aged'],
        elderly: ['elderly', 'senior', 'aged']
      },
      faceShape: {
        round: ['round face', 'circular face', 'full cheeks'],
        oval: ['oval face', 'balanced proportions', 'classic face shape'],
        square: ['square jaw', 'angular face', 'strong jawline'],
        heart: ['heart-shaped face', 'pointed chin', 'wide forehead'],
        diamond: ['diamond face', 'high cheekbones', 'narrow forehead']
      },
      eyeColor: {
        brown: ['brown eyes', 'dark brown eyes', 'warm brown eyes', 'chocolate eyes'],
        blue: ['blue eyes', 'sky blue eyes', 'deep blue eyes', 'sapphire eyes'],
        green: ['green eyes', 'emerald eyes', 'jade eyes', 'forest green eyes'],
        hazel: ['hazel eyes', 'amber eyes', 'golden brown eyes'],
        gray: ['gray eyes', 'silver eyes', 'steel gray eyes']
      },
      eyeShape: {
        almond: ['almond-shaped eyes', 'elegant eye shape'],
        round: ['round eyes', 'large round eyes', 'wide eyes'],
        upturned: ['upturned eyes', 'cat-like eyes'],
        downturned: ['downturned eyes', 'droopy eyes'],
        monolid: ['monolid eyes', 'single eyelid']
      }
    },
    // 发型特征
    hair: {
      color: {
        black: ['black hair', 'jet black hair', 'raven black hair'],
        brown: ['brown hair', 'chestnut brown', 'chocolate brown hair'],
        blonde: ['blonde hair', 'golden blonde', 'platinum blonde', 'honey blonde'],
        red: ['red hair', 'auburn hair', 'copper red hair', 'strawberry blonde'],
        blue: ['blue hair', 'navy blue hair', 'electric blue hair', 'teal hair'],
        pink: ['pink hair', 'rose pink hair', 'bubblegum pink hair'],
        purple: ['purple hair', 'violet hair', 'lavender hair'],
        white: ['white hair', 'silver hair', 'platinum white hair'],
        gray: ['gray hair', 'silver gray hair']
      },
      style: {
        long: ['long hair', 'waist-length hair', 'flowing long hair'],
        medium: ['shoulder-length hair', 'medium length hair'],
        short: ['short hair', 'bob cut', 'pixie cut'],
        ponytail: ['ponytail', 'high ponytail', 'side ponytail'],
        twintails: ['twin tails', 'pigtails', 'double ponytails'],
        braided: ['braided hair', 'french braid', 'side braid'],
        curly: ['curly hair', 'wavy hair', 'spiral curls'],
        straight: ['straight hair', 'sleek straight hair']
      },
      texture: {
        smooth: ['smooth hair', 'silky hair', 'glossy hair'],
        wavy: ['wavy hair', 'gentle waves', 'beach waves'],
        curly: ['curly hair', 'tight curls', 'bouncy curls'],
        coarse: ['coarse hair', 'thick hair', 'voluminous hair']
      }
    },
    // 体型特征
    body: {
      height: {
        petite: ['petite', 'short stature', 'small frame'],
        average: ['average height', 'medium height', 'normal stature'],
        tall: ['tall', 'above average height', 'statuesque']
      },
      build: {
        slim: ['slim build', 'slender', 'lean physique'],
        athletic: ['athletic build', 'fit physique', 'toned body'],
        average: ['average build', 'normal physique', 'medium build'],
        curvy: ['curvy figure', 'hourglass figure', 'feminine curves'],
        stocky: ['stocky build', 'broad shoulders', 'sturdy frame']
      }
    },
    // 服装类别
    clothing: {
      school: {
        uniform: ['school uniform', 'sailor uniform', 'blazer uniform', 'traditional school outfit'],
        casual: ['casual school clothes', 'student attire', 'everyday school wear']
      },
      casual: {
        everyday: ['casual clothes', 'comfortable outfit', 'relaxed attire'],
        trendy: ['fashionable outfit', 'stylish clothes', 'modern casual wear']
      },
      formal: {
        business: ['business attire', 'professional outfit', 'formal wear'],
        evening: ['evening dress', 'formal gown', 'elegant attire']
      }
    }
  };

  // 场景环境维度元素库
  static readonly SCENE_ELEMENTS = {
    // 空间构成
    spaces: {
      indoor: {
        classroom: ['classroom', 'school classroom', 'lecture hall', 'study room'],
        home: ['living room', 'bedroom', 'kitchen', 'dining room', 'home interior'],
        office: ['office space', 'workplace', 'corporate office', 'meeting room'],
        cafe: ['cafe interior', 'coffee shop', 'restaurant', 'dining establishment']
      },
      outdoor: {
        school: ['school courtyard', 'school grounds', 'campus', 'playground'],
        urban: ['city street', 'urban environment', 'downtown area', 'metropolitan setting'],
        nature: ['park', 'garden', 'forest', 'natural environment', 'outdoor scenery'],
        rooftop: ['rooftop', 'building top', 'elevated outdoor space']
      }
    },
    // 环境氛围
    atmosphere: {
      timeOfDay: {
        morning: ['morning light', 'early morning', 'dawn', 'sunrise'],
        midday: ['midday sun', 'noon', 'bright daylight', 'high sun'],
        afternoon: ['afternoon light', 'late afternoon', 'golden hour'],
        evening: ['evening light', 'dusk', 'sunset', 'twilight'],
        night: ['night time', 'evening darkness', 'moonlight', 'artificial lighting']
      },
      weather: {
        clear: ['clear sky', 'sunny weather', 'bright day', 'cloudless sky'],
        cloudy: ['cloudy sky', 'overcast', 'gray clouds', 'diffused light'],
        rainy: ['rainy weather', 'rain drops', 'wet surfaces', 'stormy atmosphere'],
        snowy: ['snowy weather', 'falling snow', 'winter atmosphere', 'snow-covered']
      },
      lighting: {
        natural: ['natural lighting', 'sunlight', 'daylight', 'window light'],
        artificial: ['artificial lighting', 'indoor lights', 'lamp light', 'fluorescent lighting'],
        dramatic: ['dramatic lighting', 'strong shadows', 'high contrast', 'cinematic lighting'],
        soft: ['soft lighting', 'gentle illumination', 'diffused light', 'warm glow']
      }
    },
    // 色彩调色板
    colorPalettes: {
      warm: {
        primary: ['warm tones', 'orange hues', 'red accents', 'golden colors'],
        mood: 'cozy and inviting'
      },
      cool: {
        primary: ['cool tones', 'blue hues', 'green accents', 'purple shades'],
        mood: 'calm and serene'
      },
      neutral: {
        primary: ['neutral tones', 'beige colors', 'gray shades', 'earth tones'],
        mood: 'balanced and natural'
      },
      vibrant: {
        primary: ['vibrant colors', 'bright hues', 'saturated tones', 'bold colors'],
        mood: 'energetic and lively'
      }
    }
  };

  // 镜头语言维度元素库
  static readonly CAMERA_ELEMENTS = {
    shotTypes: {
      closeUp: {
        name: 'close-up shot',
        description: 'tight framing on face or object',
        usage: ['emotional moments', 'detail focus', 'intimate scenes']
      },
      mediumShot: {
        name: 'medium shot',
        description: 'waist up framing',
        usage: ['dialogue scenes', 'character interaction', 'balanced composition']
      },
      fullShot: {
        name: 'full shot',
        description: 'entire subject visible',
        usage: ['action sequences', 'establishing character', 'movement']
      },
      wideShot: {
        name: 'wide shot',
        description: 'subject in environment',
        usage: ['establishing shots', 'environmental context', 'group scenes']
      }
    },
    angles: {
      eyeLevel: {
        name: 'eye level',
        description: 'camera at subject eye height',
        effect: 'neutral perspective'
      },
      lowAngle: {
        name: 'low angle',
        description: 'camera below subject',
        effect: 'powerful, imposing feeling'
      },
      highAngle: {
        name: 'high angle',
        description: 'camera above subject',
        effect: 'vulnerable, diminished feeling'
      },
      dutchAngle: {
        name: 'dutch angle',
        description: 'tilted camera',
        effect: 'tension, unease, dynamic energy'
      }
    },
    movements: {
      static: {
        name: 'static shot',
        description: 'no camera movement'
      },
      pan: {
        name: 'pan',
        description: 'horizontal camera movement'
      },
      tilt: {
        name: 'tilt',
        description: 'vertical camera movement'
      },
      zoom: {
        name: 'zoom',
        description: 'lens focal length change'
      }
    }
  };

  // 风格与情绪维度元素库
  static readonly STYLE_ELEMENTS = {
    artStyles: {
      anime: {
        traditional: ['traditional anime style', 'classic anime art', 'hand-drawn animation'],
        modern: ['modern anime style', 'contemporary anime art', 'digital anime'],
        realistic: ['realistic anime style', 'semi-realistic anime', 'detailed anime art'],
        stylized: ['stylized anime', 'artistic anime style', 'unique anime aesthetic']
      },
      quality: {
        high: ['high quality', 'detailed artwork', 'professional animation', 'studio quality'],
        cinematic: ['cinematic quality', 'movie-like', 'film quality', 'theatrical animation']
      }
    },
    moods: {
      emotional: {
        happy: ['joyful mood', 'cheerful atmosphere', 'positive energy', 'uplifting feeling'],
        sad: ['melancholic mood', 'somber atmosphere', 'emotional weight', 'touching moment'],
        peaceful: ['serene mood', 'calm atmosphere', 'tranquil feeling', 'peaceful moment'],
        tense: ['tense atmosphere', 'suspenseful mood', 'dramatic tension', 'intense feeling'],
        romantic: ['romantic mood', 'intimate atmosphere', 'tender moment', 'loving feeling']
      },
      energy: {
        high: ['high energy', 'dynamic action', 'vibrant movement', 'energetic scene'],
        medium: ['moderate energy', 'balanced pacing', 'steady rhythm', 'comfortable pace'],
        low: ['low energy', 'slow pacing', 'gentle rhythm', 'relaxed tempo']
      }
    }
  };

  // 动作与表演维度元素库
  static readonly ACTION_ELEMENTS = {
    characterActions: {
      basic: {
        walking: ['walking', 'strolling', 'stepping forward', 'moving'],
        standing: ['standing', 'standing still', 'stationary', 'upright position'],
        sitting: ['sitting', 'seated position', 'sitting down', 'resting'],
        running: ['running', 'jogging', 'sprinting', 'fast movement']
      },
      expressive: {
        smiling: ['smiling', 'grinning', 'happy expression', 'joyful face'],
        talking: ['speaking', 'talking', 'conversing', 'dialogue'],
        thinking: ['thinking', 'contemplating', 'pondering', 'reflective'],
        surprised: ['surprised expression', 'shocked face', 'amazed look', 'startled']
      },
      interactive: {
        pointing: ['pointing', 'gesturing', 'indicating direction', 'showing'],
        waving: ['waving', 'greeting gesture', 'farewell wave', 'hand motion'],
        reaching: ['reaching out', 'extending hand', 'grasping', 'touching']
      }
    },
    microExpressions: {
      subtle: ['subtle expression change', 'micro-expression', 'slight facial movement'],
      natural: ['natural expression', 'authentic emotion', 'genuine feeling'],
      animated: ['animated expression', 'exaggerated emotion', 'dramatic facial change']
    }
  };

  /**
   * 获取角色外观描述
   */
  static getCharacterAppearanceElements(appearance: Partial<CharacterAppearance>): string[] {
    const elements: string[] = [];

    if (appearance.face) {
      if (appearance.face.age) {
        const ageElements = this.CHARACTER_ELEMENTS.face.age[appearance.face.age as keyof typeof this.CHARACTER_ELEMENTS.face.age];
        if (ageElements) elements.push(...ageElements);
      }
      if (appearance.face.eyeColor) {
        const eyeElements = this.CHARACTER_ELEMENTS.face.eyeColor[appearance.face.eyeColor as keyof typeof this.CHARACTER_ELEMENTS.face.eyeColor];
        if (eyeElements) elements.push(...eyeElements);
      }
    }

    if (appearance.hair) {
      if (appearance.hair.color) {
        const colorElements = this.CHARACTER_ELEMENTS.hair.color[appearance.hair.color as keyof typeof this.CHARACTER_ELEMENTS.hair.color];
        if (colorElements) elements.push(...colorElements);
      }
      if (appearance.hair.style) {
        const styleElements = this.CHARACTER_ELEMENTS.hair.style[appearance.hair.style as keyof typeof this.CHARACTER_ELEMENTS.hair.style];
        if (styleElements) elements.push(...styleElements);
      }
    }

    return elements;
  }

  /**
   * 获取场景环境元素
   */
  static getSceneElements(sceneType: string, atmosphere?: Partial<SceneAtmosphere>): string[] {
    const elements: string[] = [];

    // 添加场景类型元素
    const sceneElements = this.findSceneTypeElements(sceneType);
    elements.push(...sceneElements);

    // 添加氛围元素
    if (atmosphere) {
      if (atmosphere.timeOfDay) {
        const timeElements = this.SCENE_ELEMENTS.atmosphere.timeOfDay[atmosphere.timeOfDay as keyof typeof this.SCENE_ELEMENTS.atmosphere.timeOfDay];
        if (timeElements) elements.push(...timeElements);
      }
      if (atmosphere.weather?.condition) {
        const weatherElements = this.SCENE_ELEMENTS.atmosphere.weather[atmosphere.weather.condition as keyof typeof this.SCENE_ELEMENTS.atmosphere.weather];
        if (weatherElements) elements.push(...weatherElements);
      }
    }

    return elements;
  }

  /**
   * 查找场景类型元素
   */
  private static findSceneTypeElements(sceneType: string): string[] {
    for (const category of Object.values(this.SCENE_ELEMENTS.spaces)) {
      for (const [key, elements] of Object.entries(category)) {
        if (key.includes(sceneType.toLowerCase()) || elements.some(el => el.includes(sceneType.toLowerCase()))) {
          return elements;
        }
      }
    }
    return [];
  }

  /**
   * 获取镜头规格元素
   */
  static getCameraElements(cameraSpec: Partial<CameraSpecification>): string[] {
    const elements: string[] = [];

    if (cameraSpec.shotType) {
      elements.push(cameraSpec.shotType.name);
    }

    if (cameraSpec.angle) {
      const angleKey = Object.keys(this.CAMERA_ELEMENTS.angles).find(key => 
        this.CAMERA_ELEMENTS.angles[key as keyof typeof this.CAMERA_ELEMENTS.angles].name === cameraSpec.angle?.vertical
      );
      if (angleKey) {
        elements.push(this.CAMERA_ELEMENTS.angles[angleKey as keyof typeof this.CAMERA_ELEMENTS.angles].name);
      }
    }

    return elements;
  }

  /**
   * 获取风格和情绪元素
   */
  static getStyleElements(style: Partial<StyleAndMood>): string[] {
    const elements: string[] = [];

    if (style.artStyle?.primary) {
      const styleElements = this.findStyleElements(style.artStyle.primary);
      elements.push(...styleElements);
    }

    if (style.mood?.overall) {
      const moodElements = this.findMoodElements(style.mood.overall);
      elements.push(...moodElements);
    }

    return elements;
  }

  /**
   * 查找风格元素
   */
  private static findStyleElements(styleName: string): string[] {
    for (const category of Object.values(this.STYLE_ELEMENTS.artStyles)) {
      for (const elements of Object.values(category)) {
        if (Array.isArray(elements) && elements.some(el => el.includes(styleName.toLowerCase()))) {
          return elements;
        }
      }
    }
    return [];
  }

  /**
   * 查找情绪元素
   */
  private static findMoodElements(moodName: string): string[] {
    for (const category of Object.values(this.STYLE_ELEMENTS.moods)) {
      for (const [key, elements] of Object.entries(category)) {
        if (key.includes(moodName.toLowerCase()) || elements.some(el => el.includes(moodName.toLowerCase()))) {
          return elements;
        }
      }
    }
    return [];
  }

  /**
   * 获取动作元素
   */
  static getActionElements(actions: string[]): string[] {
    const elements: string[] = [];

    for (const action of actions) {
      const actionElements = this.findActionElements(action);
      elements.push(...actionElements);
    }

    return elements;
  }

  /**
   * 查找动作元素
   */
  private static findActionElements(actionName: string): string[] {
    for (const category of Object.values(this.ACTION_ELEMENTS.characterActions)) {
      for (const [key, elements] of Object.entries(category)) {
        if (key.includes(actionName.toLowerCase()) || elements.some(el => el.includes(actionName.toLowerCase()))) {
          return elements;
        }
      }
    }
    return [];
  }
}
