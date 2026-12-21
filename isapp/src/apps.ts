export type AppCategory = 'labs' | 'productivity' | 'utility' | 'links';

export type AppIconKey =
  | 'scroll'
  | 'tower'
  | 'palette'
  | 'landmark'
  | 'globe'
  | 'compass'
  | 'file-text'
  | 'shield'
  | 'orbit'
  | 'calculator'
  | 'wallet'
  | 'github'
  | 'archive'
  | 'move-horizontal'
  | 'wrench'
  | 'cpu';

export interface AppItem {
  id: string;
  name: string;
  category: AppCategory;
  description: string;
  icon: string;
  iconKey?: AppIconKey;
  iconType?: 'img' | 'emoji' | 'lucide';
  aiLogoKey?: string;
  uri: string;
  type: 'internal' | 'external' | 'external_link';
  gradient?: string;
  badge?: string;
  featured?: boolean;
}

export type AppsProps = AppItem[];

const apps: AppsProps = [
  // ── [1] RyuisLabs 생태계 (최우선 배치) ──
  {
    id: 'mindtower',
    name: 'Mind Tower',
    category: 'labs',
    description: '내면의 탑 · 사유와 몰입의 아키텍처',
    icon: 'tower',
    iconKey: 'tower',
    iconType: 'lucide',
    uri: '/mindtower/',
    type: 'external',
    badge: 'NEW',
    featured: true,
  },
  {
    id: 'logos-path',
    name: 'Logos Path',
    category: 'labs',
    description: '인류의 지혜 경전과 사유의 길',
    icon: 'scroll',
    iconKey: 'scroll',
    iconType: 'lucide',
    uri: '/logos-path/',
    type: 'external',
    badge: 'LIVE',
    featured: true,
  },
  {
    id: 'ryuis-brain',
    name: 'Brain',
    category: 'labs',
    description: '로컬 퍼스트 Personal AGI (J.A.R.V.I.S.) 런타임',
    icon: 'cpu',
    iconKey: 'cpu',
    iconType: 'lucide',
    uri: 'https://archive.ryuislabs.com/archive/',
    type: 'external_link',
    badge: 'RUNTIME',
    featured: true,
  },
  {
    id: 'asharyu-docs',
    name: 'Asharyu Design',
    category: 'labs',
    description: '음양오행 & 수묵 담채 디자인 시스템 문서',
    icon: '🎨',
    iconType: 'emoji',
    uri: 'https://docs.ryuislabs.com/',
    type: 'external',
    gradient: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    badge: 'DOCS',
    featured: true,
  },
  {
    id: 'isa-archive',
    name: 'ISA Archive',
    category: 'labs',
    description: '시스템 아키텍처 & 프로덕트 전체 아카이브',
    icon: '🏛️',
    iconType: 'emoji',
    uri: 'https://archive.ryuislabs.com/',
    type: 'external',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #4338ca 100%)',
    badge: 'ARCHIVE',
    featured: true,
  },
  {
    id: 'ryuislabs-portal',
    name: 'RyuisLabs',
    category: 'labs',
    description: '온디바이스 AI 비전 & 상태 검증 엔진 포털',
    icon: '🌐',
    iconType: 'emoji',
    uri: 'https://ryuislabs.com/',
    type: 'external',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    badge: 'STUDIO',
    featured: true,
  },

  // ── [2] 생산성 & 자기 숙련 (Productivity) ──
  {
    id: 'daoxin',
    name: 'Daoxin (도심)',
    category: 'productivity',
    description: '도가 철학 기반 내면 수행 & 의지 트래커',
    icon: 'https://yoonjonglyu.github.io/daoxin/pwa-64x64.png',
    iconType: 'img',
    uri: 'https://yoonjonglyu.github.io/daoxin/',
    type: 'external',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
    badge: 'ABILITY',
    featured: true,
  },
  {
    id: 'memo',
    name: 'MemoFlow',
    category: 'productivity',
    description: '오프라인 퍼스트 초경량 컴포넌트 메모장',
    icon: 'https://yoonjonglyu.github.io/memo/assets/apple-touch-icon-60x60.png',
    iconType: 'img',
    uri: 'https://yoonjonglyu.github.io/memo/',
    type: 'external',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)',
    featured: true,
  },
  {
    id: 'seedvault',
    name: 'SeedVault',
    category: 'productivity',
    description: 'Argon2id + AES-256 군사급 오프라인 볼트',
    icon: '🛡️',
    iconType: 'emoji',
    uri: 'https://archive.ryuislabs.com/work/seedvault/',
    type: 'external',
    gradient: 'linear-gradient(135deg, #059669 0%, #064e3b 100%)',
    badge: 'SECURITY',
  },
  {
    id: 'ability-gravity',
    name: 'Gravity & Time',
    category: 'productivity',
    description: 'SF 중력 세계관 시간 통제 몰입 타이머',
    icon: '🪐',
    iconType: 'emoji',
    uri: 'https://archive.ryuislabs.com/work/ability-gravity/',
    type: 'external',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #312e81 100%)',
    badge: 'ABILITY',
  },

  // ── [3] 내장 코어 유틸리티 (Utility) ──
  {
    id: 'multicalculator',
    name: '다기능 계산기',
    category: 'utility',
    description: '일반 · 공학용 수식 연산 도구',
    icon: 'calculator',
    iconKey: 'calculator',
    iconType: 'lucide',
    uri: 'multicalculator',
    type: 'internal',
    badge: 'CORE',
    featured: true,
  },
  {
    id: 'financecalculator',
    name: '금융 계산기',
    category: 'utility',
    description: '적금 · 대출 · 복리 이자 시뮬레이션',
    icon: 'wallet',
    iconKey: 'wallet',
    iconType: 'lucide',
    uri: 'financecalculator',
    type: 'internal',
    badge: 'FIN',
    featured: true,
  },

  // ── [4] 아카이브 Work & 외부 링크 ──
  {
    id: 'jjryuarchive',
    name: '전주류씨 아카이브',
    category: 'labs',
    description: '수곡파 500년 사료 & 21대 디지털 계보도',
    icon: 'archive',
    iconKey: 'archive',
    iconType: 'lucide',
    uri: 'https://archive.ryuislabs.com/jjryuarchive/',
    type: 'external_link',
    badge: 'ARCHIVE',
    featured: true,
  },
  {
    id: 'custom-swipe',
    name: 'Custom Swipe',
    category: 'links',
    description: '헤드리스 멀티 프레임워크 스와이프 엔진',
    icon: 'move-horizontal',
    iconKey: 'move-horizontal',
    iconType: 'lucide',
    uri: 'https://archive.ryuislabs.com/work/custom-swipe/',
    type: 'external_link',
    badge: 'WORK',
  },
  {
    id: 'isa-util',
    name: 'ISA Util',
    category: 'links',
    description: '의존성 없는 TypeScript 유틸리티 라이브러리',
    icon: 'wrench',
    iconKey: 'wrench',
    iconType: 'lucide',
    uri: 'https://archive.ryuislabs.com/work/isa-util/',
    type: 'external_link',
    badge: 'WORK',
  },
  {
    id: 'iapp-github',
    name: 'IsApp GitHub',
    category: 'links',
    description: 'yoonjonglyu/iapp 소스 코드 저장소',
    icon: 'github',
    iconKey: 'github',
    iconType: 'lucide',
    uri: 'https://github.com/yoonjonglyu/iapp',
    type: 'external_link',
    badge: 'REPO',
  },
];

export default apps;
