import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { MdBlock } from "react-icons/md";

import { cx } from "@utils";

import { Skeleton } from "./Skeleton";
import { EmptyState } from "./EmptyState";

import styles from "./feedback.module.css";

interface AsyncListProps<T> {
  query: {
    data?: T[];
    isPending: boolean;
    isError: boolean;
    refetch: () => unknown;
  };
  empty: string;
  render: (item: T) => ReactNode;
  className?: string;
  totalSkeletons?: number;
  skeletonHeight?: number;
  EmptyStateIconComponent?: IconType;
}

export function AsyncList<T>({
  query,
  empty,
  render,
  className,
  totalSkeletons,
  skeletonHeight,
  EmptyStateIconComponent,
}: AsyncListProps<T>) {
  if (query.isPending) {
    return (
      <Skeleton
        rows={totalSkeletons}
        height={skeletonHeight}
      />
    );
  }

  if (query.isError) {
    return (
      <EmptyState
        IconComponent={MdBlock}
        message="This couldn’t be loaded."
        actionLabel="Try again"
        onAction={() => void query.refetch()}
      />
    );
  }

  return query.data?.length ? (
    <div className={cx(styles.stack, className)}>{query.data.map(render)}</div>
  ) : (
    <EmptyState
      message={empty}
      IconComponent={EmptyStateIconComponent}
    />
  );
}
