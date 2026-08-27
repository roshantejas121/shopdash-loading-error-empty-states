/** Mercantile Ledger design reminder: shared state components maintain a single calm recovery language. */
import type { MouseEventHandler, ReactNode } from "react";

export interface SkeletonCardProps {
  count?: number;
  variant?: "ledger" | "customers" | "metrics";
}

export interface ErrorMessageProps {
  message: string;
  onRetry?: MouseEventHandler<HTMLButtonElement>;
}

export interface EmptyStateProps {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: MouseEventHandler<HTMLButtonElement>;
  children?: ReactNode;
}

export function SkeletonCard(props: SkeletonCardProps): JSX.Element;
export function ErrorMessage(props: ErrorMessageProps): JSX.Element;
export function EmptyState(props: EmptyStateProps): JSX.Element;
