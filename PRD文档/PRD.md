## 1. Product Overview
大学生AI求职助手是一款面向大学生的智能化求职辅导产品，通过AI技术将模糊的求职过程拆解为可执行的行动路径。
- 解决大学生求职信息不对称、经验缺乏、焦虑放大的痛点，帮助学生理解岗位真实要求，制定个性化求职路线图。
- 目标用户为大二、大三、大四学生及职场新人，市场潜力巨大。

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Normal User | Email registration | Access to all basic features, limited AI usage |
| Premium User | Subscription | Unlimited AI usage, advanced features |

### 2.2 Feature Module
1. **Grade Selection Page**: User selects their academic year (sophomore, junior, senior)
2. **Home Page**: Personalized dashboard based on user's academic year
3. **Assessment Module**: Provides career assessment and job matching
4. **Project Teaching Module**: Offers project guidance and learning resources
5. **Resume Optimization Module**: Helps optimize resume and aggregate information
6. **Micro-Start Module**: Provides short-term practice projects
7. **JD Translator Page**: Analyzes job descriptions and provides insights
8. **Skill Tree Page**: Visualizes required skills for target positions
9. **AI Mock Interview Page**: Provides simulated interview practice

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Grade Selection | Grade Cards | Allows users to select their academic year (sophomore, junior, senior) with visual indicators and descriptions |
| Home Page | Dashboard | Personalized content based on academic year, including progress tracking, task lists, and relevant resources |
| Assessment Module | Career Assessment | Provides career profile assessment based on interests, abilities, and values |
| Assessment Module | Job Matching | Analyzes user's match with target positions |
| Assessment Module | Gap Analysis | Evaluates skill gaps between user and target position requirements |
| Project Teaching Module | Project Incubator | AI-assisted personal project design |
| Project Teaching Module | Course Resources | Provides learning courses for relevant skills |
| Project Teaching Module | Practical Projects | Recommends suitable practice projects |
| Resume Optimization Module | Resume Diagnosis | AI analyzes resume problems and provides optimization suggestions |
| Resume Optimization Module | Information Aggregation | Integrates user's projects, internships, skills, etc. |
| Resume Optimization Module | Resume Templates | Provides professional resume templates |
| Micro-Start Module | Light Practice | Small projects that can be completed in 2-3 days |
| Micro-Start Module | Quick Start | Entry guides for different positions |
| Micro-Start Module | Action Plan | Short-term executable task lists |
| JD Translator | JD Analysis | Allows users to input job descriptions and receive analysis of real job content, skill requirements, and matching score |
| Skill Tree | Skill Visualization | Displays required skills for target positions in a tree structure, with progress tracking and learning resources |
| AI Mock Interview | Interview Simulation | Provides simulated interview practice with AI面试官, including feedback and performance analysis |

## 3. Core Process

### 3.1 Main User Flow
```mermaid
flowchart TD
    Start([进入产品]) --> GradeSelect{年级选择}
    GradeSelect -->|大二| Explore[探索期]
    GradeSelect -->|大三| Build[建设期]
    GradeSelect -->|大四| Sprint[冲刺期]
    
    Explore --> FindDirection[找到方向]
    Build --> SkillBuild[技能建设]
    Sprint --> JobSearch[求职冲刺]
    
    FindDirection --> Assessment[测评]
    FindDirection --> JobExperience[岗位体验]
    FindDirection --> MicroStart[微启动]
    
    SkillBuild --> ProjectTeach[项目带教]
    SkillBuild --> SkillTree[技能树]
    SkillBuild --> ResumeOpt[简历优化]
    
    JobSearch --> MockInterview[模拟面试]
    JobSearch --> JDTranslator[JD分析]
    JobSearch --> ResumeOpt[简历优化]
    
    Assessment --> DecisionSupport[用户故事-辅助决策]
    ProjectTeach --> CourseResources[课程资源]
    ResumeOpt --> InfoAggregation[信息聚合]
```

### 3.2 Feature Architecture Connection

#### Horizontal Connection (Inter-Feature Relationships)
1. **Assessment Module with Other Modules**
   - Assessment results guide learning directions for Project Teaching Module
   - Assessment results provide focus areas for Resume Optimization Module
   - Assessment results provide basic data for Decision Support

2. **Project Teaching Module with Other Modules**
   - Project outcomes can be used for Resume Optimization
   - Project progress can be tracked in Skill Tree
   - Project content can be used as interview preparation material

3. **Resume Optimization Module with Other Modules**
   - Resume optimization results can be fed back to Assessment to update matching scores
   - Resume optimization needs can guide Project Teaching content
   - Resume content can serve as the foundation for interview preparation

4. **Micro-Start Module with Other Modules**
   - Micro-Start projects can complement Project Teaching
   - Micro-Start outcomes can be used for Resume Optimization
   - Micro-Start experiences can be fed back to Assessment

#### Vertical Connection (User Growth Path)
1. **Exploration Phase (Sophomore)**
   - Focus: Assessment, Job Experience, Micro-Start
   - Goal: Establish career awareness, find direction

2. **Building Phase (Junior)**
   - Focus: Project Teaching, Skill Tree, Resume Optimization
   - Goal: Accumulate abilities, bridge gaps

3. **Sprint Phase (Senior)**
   - Focus: AI Mock Interview, JD Analysis, Resume Optimization
   - Goal: Efficient job search, get offers

## 4. User Interface Design
### 4.1 Design Style
- Primary color: #4F6EF7 (blue)
- Secondary colors: #FF9500 (orange for exploration), #34C759 (green for building), #4F6EF7 (blue for sprint)
- Button style: Rounded corners, subtle shadows, hover effects
- Font: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif
- Layout style: Card-based, clean, with clear visual hierarchy
- Icon style: Linear icons with consistent line width

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Grade Selection | Grade Cards | Gradient background, animated cards with icons, smooth transitions, responsive layout |
| Home Page | Dashboard | Card-based layout, progress indicators, task lists, personalized recommendations, smooth animations |
| Assessment Module | Career Assessment | Interactive assessment questions, progress indicators, result visualization |
| Project Teaching Module | Project Incubator | Project idea generator, step-by-step guidance, resource links |
| Resume Optimization Module | Resume Diagnosis | Upload area, analysis results, optimization suggestions, before/after comparison |
| Micro-Start Module | Light Practice | Project cards with time estimates, difficulty levels, skill tags |
| JD Translator | JD Analysis | Text input area, loading animations, result cards with tabs, skill tree visualization, matching score display |
| Skill Tree | Skill Visualization | Interactive tree structure, progress indicators, skill nodes with status, learning resources links |
| AI Mock Interview | Interview Simulation | Chat interface, AI面试官 avatar, response input area, feedback cards, performance metrics |

### 4.3 Responsiveness
- Mobile-first design with responsive breakpoints
- Touch optimization for mobile devices
- Adaptive layouts for different screen sizes
- Consistent experience across devices

### 4.4 3D Scene Guidance
Not applicable for this product.