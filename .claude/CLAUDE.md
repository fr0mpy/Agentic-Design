# 🤖 Claude IDE Agent Entry Point - Sportsbook MFE

**📝 This is Claude's entry point to our shared rule system. All comprehensive rules are in `.claude/rules/` directory.**

## ⚡ CRITICAL: MANDATORY TASK CLASSIFICATION (EXECUTE FIRST)

**🎯 BEFORE DOING ANYTHING ELSE, EVERY AGENT MUST:**

1. **📋 ANALYZE USER PROMPT** - Break down the request into specific task categories
2. **🗺️ MAP TO RULES** - Use `@.claude/rules/task-to-rules-map.ts` to identify required rule files
3. **📚 LOAD MATCHING RULES** - Read ALL rule files that apply to the identified task type
4. **✅ VERIFY COVERAGE** - Ensure no task aspects are missed in rule mapping

**Examples of Task Classification:**
- "Fix button styling" → `STYLING_RULES, COMPONENT_STYLING, BRAND_THEMING`
- "Debug state management" → `REDUX_RULES, STATE_MANAGEMENT, QUALITY_RULES`
- "Add new component" → `COMPONENT_RULES, SAFETY_RULES, INTEGRATION_RULES`
- "Optimize performance" → `PERFORMANCE_RULES, OPTIMIZATION_RULES, QUALITY_RULES`
- "Add console logs for debugging" → `DEBUGGING_RULES, LOGGING_RULES, QUALITY_RULES`
- "Debug interaction flow" → `DEBUGGING_RULES, COMPONENT_RULES, STATE_MANAGEMENT`
- "Track user input with logs" → `DEBUGGING_RULES, LOGGING_RULES, EVENT_HANDLING`

**🚨 FAILURE TO CLASSIFY = INCOMPLETE RULE COVERAGE = PROJECT RISK**

## 🚨 MANDATORY: READ THIS FIRST

**Every Claude agent MUST read this file and our shared rules before starting ANY work.**

## 🚀 CRITICAL START SEQUENCE (NON-NEGOTIABLE)

### Step 1: 🚨 Critical Rules (MANDATORY - Auto-included)
@.claude/rules/critical-rules.ts
- Contains **ABSOLUTE PROHIBITIONS** (what NEVER to do)
- Lists **MANDATORY REQUIREMENTS** (what MUST be done)  
- Provides **SAFETY PROTOCOLS** and emergency procedures
- **CRITICAL**: ASK BEFORE CREATING if unsure whether similar functionality exists

### Step 2: 🛡️ Safety Rules (MANDATORY - Auto-included) 
@.claude/rules/safety-rules.ts
- Defines what files you **CAN/CANNOT modify**
- Explains **integration safety protocols**
- Covers **verification requirements** and rollback strategies

### Step 3: 🎯 Task Rules Mapping (Auto-included)
@.claude/rules/task-to-rules-map.ts
Use this to find which additional rule files apply to your specific task.

### Step 4: 📋 Implementation Checklists (Reference Available)
@.claude/rules/implementation-checklists.ts
Based on your task, select the appropriate checklist for verification.

### Step 5: 📖 Project Documentation (Reference Available)
@.claude/docs/quickbetslip-prd.md - Complete QuickBetslip implementation guide

## 🚨 MANDATORY ACKNOWLEDGMENT

**Claude agent MUST respond with this EXACT format before starting:**

```
🚨 CRITICAL RULES ACKNOWLEDGMENT:

⚡ TASK CLASSIFICATION COMPLETED:
🫡 🫡 🫡 YESSIR I HAVE READ ALL RULES 🫡 🫡 🫡
```

## 🧠 SESSION MEMORY & CONTINUITY

**IMPORTANT:** For conversation continuity, always read:
@.claude/SESSION_MEMORY.md
- Contains current session context and progress
- Updated each session with key decisions and next steps  
- Provides context for resuming previous conversations
- Gets rewritten (not appended) to avoid bloat

## 🎯 CLAUDE-SPECIFIC CAPABILITIES

### BMad Agent System Access
@.claude/commands/ - Advanced agent orchestration system

Claude agents have access to additional capabilities:
- **@analyst** - Business analysis and research
- **@architect** - System design and architecture  
- **@pm** - Product management and PRD creation
- **@dev** - Full-stack development
- **@qa** - Quality assurance and testing
- **@bmad-orchestrator** - Multi-agent coordination

### Enhanced Context Understanding
Claude agents excel at:
- Complex reasoning across multiple rule files
- Deep understanding of business context
- Advanced conflict detection and resolution
- Comprehensive implementation planning

## 📚 SHARED RULE SYSTEM

This entry point references our shared rule system:
- **📁 .claude/rules/** - All detailed technical rules and patterns (shared by Claude & Cursor)
- **📁 .claude/docs/** - PRDs and implementation guides  
- **📁 .claude/commands/** - BMad agent system (Claude-specific)

## 🤝 WORKING WITH CURSOR AGENTS

Both Claude and Cursor agents reference the same rule files in `.claude/rules/` ensuring:
- ✅ **Consistent standards** across all agent interactions
- ✅ **Shared understanding** of codebase patterns
- ✅ **Unified approach** to safety and quality
- ✅ **Same implementation patterns** regardless of agent

---

**🎯 Claude and Cursor agents now sing from the same hymn sheet via shared rules!**