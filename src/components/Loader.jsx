import React from "react";

export function Spinner({ size = 40 }) {
  return (
    <div className="flex items-center justify-center py-10">
      <div
        style={{ width: size, height: size }}
        className="animate-spin rounded-full border-4 border-primary/20 border-t-primary"
      />
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden bg-white dark:bg-white/5 shadow-card">
      <div className="skeleton h-44 w-full" />
      <div className="p-5 space-y-3">
        <div className="skeleton h-4 w-2/3 rounded" />
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-3 w-5/6 rounded" />
        <div className="skeleton h-8 w-1/3 rounded-full mt-2" />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}
