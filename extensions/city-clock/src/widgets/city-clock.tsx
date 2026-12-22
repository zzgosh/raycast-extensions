import { Action, ActionPanel, getPreferenceValues, Widget } from "@raycast/api";
import { useEffect, useState } from "react";
import { formatDate, formatTime, parseCities } from "../time";

const MINUTE = 60_000;

/** The current time, updated as each minute starts. */
function useCurrentMinute() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setTimeout(() => setNow(new Date()), MINUTE - (Date.now() % MINUTE));
    return () => clearTimeout(timer);
  }, [now]);

  return now;
}

export default function CityClock() {
  const { city1, city2, city3, hour24 } = getPreferenceValues<Preferences.Widgets.CityClock>();
  const now = useCurrentMinute();

  return (
    <Widget.List isLoading={false}>
      <Widget.EmptyState title="No city" subtitle="Choose one in the widget's settings" />
      {parseCities([city1, city2, city3]).map(({ id, name, timeZone }) => {
        const time = formatTime(now, timeZone, hour24);
        const date = formatDate(now, timeZone);
        return (
          <Widget.List.Item
            key={id}
            id={id}
            subtitle={`${name} · ${date}`}
            title={time}
            actions={
              <ActionPanel>
                <Action.CopyToClipboard title="Copy Time and Date" content={`${time} · ${date} (${name})`} />
              </ActionPanel>
            }
          />
        );
      })}
    </Widget.List>
  );
}
