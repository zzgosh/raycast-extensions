import { Action, ActionPanel, getPreferenceValues, Widget } from "@raycast/api";
import { useEffect, useState } from "react";
import { formatDate, formatTime, formatZone, parseCities } from "../time";

const MINUTE = 60_000;

/** The current time, updated as each minute starts. */
function useCurrentMinute() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    // Count from the shown minute, not the current one, so a minute that starts before this effect runs isn't skipped.
    const nextMinute = (Math.floor(now.getTime() / MINUTE) + 1) * MINUTE;
    const timer = setTimeout(() => setNow(new Date()), nextMinute - Date.now());
    return () => clearTimeout(timer);
  }, [now]);

  return now;
}

export default function CityClock() {
  const { city1, city2, city3, hour24 } = getPreferenceValues<Preferences.Widgets.CityClock>();
  const now = useCurrentMinute();

  return (
    <Widget.Stats isLoading={false}>
      <Widget.EmptyState title="No city" subtitle="Choose one in the widget's settings" />
      {parseCities([city1, city2, city3]).map(({ id, name, timeZone }) => {
        const time = formatTime(now, timeZone, hour24);
        const date = formatDate(now, timeZone);
        const zone = formatZone(now, timeZone);
        return (
          <Widget.Stats.Item
            key={id}
            id={id}
            title={[...new Set([name, zone, date])].join(" · ")}
            value={time}
            actions={
              <ActionPanel>
                <Action.CopyToClipboard title="Copy Time and Date" content={`${time} ${zone} · ${date} (${name})`} />
              </ActionPanel>
            }
          />
        );
      })}
    </Widget.Stats>
  );
}
