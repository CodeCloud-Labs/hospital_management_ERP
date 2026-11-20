import React from 'react';
import { Bell, CheckCheck, AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { useApp } from '../context';
import { PageHeader, Btn, Badge } from '../components/UI';

const TYPE_CONFIG: Record<string, { icon: React.ReactNode; bg: string; border: string }> = {
  error: { icon: <AlertCircle size={16} className="text-red-500" />, bg: 'bg-red-50 dark:bg-red-950', border: 'border-red-200 dark:border-red-800' },
  success: { icon: <CheckCircle size={16} className="text-emerald-500" />, bg: 'bg-emerald-50 dark:bg-emerald-950', border: 'border-emerald-200 dark:border-emerald-800' },
  warning: { icon: <AlertTriangle size={16} className="text-amber-500" />, bg: 'bg-amber-50 dark:bg-amber-950', border: 'border-amber-200 dark:border-amber-800' },
  info: { icon: <Info size={16} className="text-sky-500" />, bg: 'bg-sky-50 dark:bg-sky-950', border: 'border-sky-200 dark:border-sky-800' },
};

export default function Notifications() {
  const { state, dispatch } = useApp();
  const unread = state.notifications.filter(n => !n.read).length;

  return (
    <div>
      <PageHeader title="Notifications" subtitle="System alerts and important hospital notifications."
        actions={
          unread > 0 ? (
            <Btn variant="secondary" icon={<CheckCheck size={14} />} onClick={() => dispatch({ type: 'MARK_ALL_READ' })}>
              Mark all as read
            </Btn>
          ) : undefined
        }
      />

      <div className="flex items-center gap-4 mb-5">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-slate-500" />
          <span className="text-sm text-slate-600 dark:text-slate-400">{state.notifications.length} notifications</span>
        </div>
        {unread > 0 && <Badge label={`${unread} unread`} variant="red" />}
      </div>

      <div className="space-y-2">
        {state.notifications.map(n => {
          const cfg = TYPE_CONFIG[n.type] ?? TYPE_CONFIG.info;
          return (
            <div key={n.id}
              className={`flex items-start gap-3 p-4 rounded-xl border transition cursor-pointer hover:shadow-sm ${n.read ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-70' : `${cfg.bg} ${cfg.border}`}`}
              onClick={() => dispatch({ type: 'MARK_NOTIFICATION_READ', id: n.id })}>
              <div className="shrink-0 mt-0.5">{cfg.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-sm font-semibold ${n.read ? 'text-slate-600 dark:text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}>{n.title}</p>
                  <span className="text-[10px] text-slate-400 shrink-0">{n.time}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{n.message}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <Badge label={n.module} variant="gray" />
                  {!n.read && <span className="w-2 h-2 rounded-full bg-sky-500" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
