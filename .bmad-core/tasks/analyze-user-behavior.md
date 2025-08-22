# analyze-user-behavior

## TASK METADATA
```yaml
type: analysis
difficulty: medium
estimated_duration: 5-10 minutes
prerequisites: FullStory event data
output: UX insights and identified issues
elicit: false
bmad_version: 1.0
```

## TASK DESCRIPTION
Analyze FullStory user behavior data to identify UX issues, patterns, and actionable insights for design improvements.

## TASK INPUTS
- **context.rawData.events**: Array of UXEvent objects from FullStory
- **context.rawData.page**: Page being analyzed  
- **context.rawData.element**: Primary element of focus

## ANALYSIS WORKFLOW

### 1. DATA OVERVIEW
- **Total Events**: Count total events in dataset
- **Time Range**: Identify timeframe of data
- **Page Focus**: Confirm page and element being analyzed
- **Session Count**: Count unique sessions

### 2. RAGE CLICK ANALYSIS
- **Rage Event Count**: Count events where `rage: true`
- **Rage Click Rate**: Calculate percentage of rage clicks vs total clicks
- **Most Problematic Elements**: Identify elements with highest rage click rates
- **Severity Assessment**: 
  - Critical: >20% rage click rate
  - High: 10-20% rage click rate  
  - Medium: 5-10% rage click rate
  - Low: <5% rage click rate

### 3. CLICK PATTERN ANALYSIS
- **High Click Count Elements**: Identify elements with unusually high click counts
- **Click Distribution**: Analyze how clicks are distributed across elements
- **Potential Dead Zones**: Elements that receive many clicks but may not be functional

### 4. SESSION BEHAVIOR PATTERNS
- **Session Duration Analysis**: Look for patterns in session lengths
- **Multi-Session Users**: Identify users with multiple sessions (potential friction)
- **Drop-off Points**: Identify where users commonly exit the flow

### 5. ELEMENT-SPECIFIC INSIGHTS
For the primary element being analyzed:
- **Click Volume**: Total interactions
- **Rage Incidents**: Number of rage click occurrences  
- **User Impact**: Number of unique users affected
- **Pattern Description**: Describe the behavioral pattern observed

## OUTPUT STRUCTURE
Generate insights in this format:

```javascript
insights: [
  {
    issue: "Descriptive title of the UX issue identified",
    evidence: "Specific data supporting this finding (e.g., '15 rage clicks across 8 sessions')",
    severity: "CRITICAL|HIGH|MEDIUM|LOW",
    affectedUsers: number,
    element: "element name",
    recommendation: "Specific action to address this issue"
  }
]
```

## ANALYSIS RULES
1. **Minimum Threshold**: Only report issues affecting 2+ users or 3+ events
2. **Statistical Context**: Always provide numerical evidence
3. **Actionable Focus**: Each insight must suggest a specific improvement
4. **Priority Ranking**: Order insights by impact (users affected × severity)
5. **Behavioral Explanation**: Explain why users might be exhibiting this behavior

## EXAMPLE INSIGHTS
- "High rage click rate on submit button indicates users expect immediate feedback"
- "Multiple clicks on non-interactive text suggests users expect it to be clickable"
- "Repeated clicks on form field suggest validation messaging is unclear"

## SUCCESS CRITERIA
- All insights are backed by quantitative data
- Recommendations are specific and actionable
- Issues are prioritized by user impact
- Analysis considers broader UX context beyond isolated clicks