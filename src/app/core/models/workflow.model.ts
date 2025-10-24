export interface Workflow {
  id: number;
  name: string;
  description: string;
  is_active: boolean;
  stages: WorkflowStage[];
}

export interface WorkflowStage {
  id: string;
  name: string;
  description: string;
  order: number;
  allowed_roles: string[];
  actions: WorkflowAction[];
  is_initial?: boolean;
  is_final?: boolean;
}

export interface WorkflowAction {
  name: string;
  label: string;
  next_stage: string;
}

export interface CaseWorkflowHistory {
  id: number;
  case_id: number;
  from_stage: string;
  to_stage: string;
  action_by: number;
  action_date: string;
  remarks?: string;
  action_name?: string;
}

export interface WorkflowExecution {
  case_id: number;
  current_stage: string;
  available_actions: WorkflowAction[];
  stage_history: CaseWorkflowHistory[];
}
