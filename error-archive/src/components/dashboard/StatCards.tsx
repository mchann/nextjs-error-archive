export default function StatCards({ stats }: { stats: any }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <p className="text-sm text-muted-foreground">Total Logs</p>
        <h4 className="text-4xl font-bold">{stats.total}</h4>
      </div>
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <p className="text-sm text-muted-foreground text-destructive">Unsolved</p>
        <h4 className="text-4xl font-bold">{stats.unsolved}</h4>
      </div>
      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <p className="text-sm text-muted-foreground text-green-600">Solved</p>
        <h4 className="text-4xl font-bold">{stats.solved}</h4>
      </div>
    </div>
  );
}