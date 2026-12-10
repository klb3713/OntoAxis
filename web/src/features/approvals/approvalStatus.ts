import type { ApprovalStatus } from "../../api/types";

const STATUS_CHIP_CLASS: Record<ApprovalStatus, string> = {
  pending: "qd-chip qd-chip--warning",
  approved: "qd-chip qd-chip--success",
  rejected: "qd-chip qd-chip--outline",
  expired: "qd-chip qd-chip--outline",
};

/** 审批状态 → QD chip 样式；状态文字始终与颜色一起呈现。 */
export function approvalStatusBadgeClass(status: ApprovalStatus): string {
  return STATUS_CHIP_CLASS[status];
}

/** 长 UUID 在列表里截断显示，完整值通过 title 暴露。 */
export function truncateId(value: string, maxLength = 12): string {
  return value.length > maxLength ? `${value.slice(0, maxLength)}…` : value;
}
