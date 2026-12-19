import { CheckCircleIcon } from "@phosphor-icons/react";
import {
  ListRow,
  ListRowContent,
  ListRowDetail,
  ListRowLeading,
  ListRowMeta,
  ListRowTitle,
} from "@byearlybird/ui";

export function Default() {
  return (
    <ul className="flex max-w-sm flex-col">
      <li>
        <ListRow href="#upper">
          <ListRowContent>
            <ListRowTitle>Upper body</ListRowTitle>
            <ListRowMeta>5 exercises</ListRowMeta>
            <ListRowDetail>
              Bench press, Overhead press, Barbell row, Pull-up, Dumbbell curl
            </ListRowDetail>
          </ListRowContent>
        </ListRow>
      </li>
      <li>
        <ListRow href="#lower" aria-current="page">
          <ListRowLeading>
            <CheckCircleIcon
              weight="fill"
              className="text-accent"
              aria-label="Complete"
            />
          </ListRowLeading>
          <ListRowContent>
            <ListRowTitle>Lower body</ListRowTitle>
            <ListRowMeta>9 of 9 sets</ListRowMeta>
            <ListRowDetail>
              Back squat, Romanian deadlift, Walking lunge
            </ListRowDetail>
          </ListRowContent>
        </ListRow>
      </li>
      <li>
        <ListRow href="#soup">
          <ListRowContent>
            <ListRowTitle>
              A recipe whose long title wraps onto a second line
            </ListRowTitle>
            <ListRowDetail lines={2}>
              Its description fills two lines at most, at any width, before it
              is clipped.
            </ListRowDetail>
          </ListRowContent>
        </ListRow>
      </li>
    </ul>
  );
}
