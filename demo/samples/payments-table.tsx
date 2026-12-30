import { DotsThreeIcon } from "@phosphor-icons/react";
import {
  Button,
  Checkbox,
  Chip,
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from "@byearlybird/ui";
import type { ChipProps } from "@byearlybird/ui";

type Status = "Paid" | "Processing" | "Pending" | "Failed";

interface Payment {
  email: string;
  status: Status;
  amount: string;
}

const statusTones: Record<Status, ChipProps["tone"]> = {
  Paid: "success",
  Processing: "info",
  Pending: "neutral",
  Failed: "danger",
};

const payments: Payment[] = [
  { email: "wren@example.com", status: "Paid", amount: "$316.00" },
  { email: "robin@example.com", status: "Paid", amount: "$242.00" },
  { email: "martin@example.com", status: "Processing", amount: "$837.00" },
  { email: "jay@example.com", status: "Failed", amount: "$721.00" },
  { email: "finch@example.com", status: "Pending", amount: "$450.00" },
];

export function PaymentsTable() {
  return (
    // `relative`, to clip the absolutely positioned hidden labels and inputs.
    <div className="relative overflow-x-auto rounded-detail border border-border">
      <table className="w-full text-start text-label text-text">
        <thead className="text-text-muted">
          <tr>
            <th className="w-0 py-2 ps-3">
              <span className="sr-only">Selected</span>
            </th>
            <th className="px-3 py-2 text-start font-medium">Status</th>
            <th className="px-3 py-2 text-start font-medium">Email</th>
            <th className="px-3 py-2 text-end font-medium">Amount</th>
            <th className="w-0 py-2 pe-2">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {payments.map(({ email, status, amount }) => (
            <tr key={email} className="border-t border-border">
              <td className="py-1.5 ps-3">
                <Checkbox
                  aria-label={`Select ${email}`}
                  className="align-middle"
                />
              </td>
              <td className="px-3 py-1.5">
                <Chip tone={statusTones[status]}>{status}</Chip>
              </td>
              <td className="px-3 py-1.5">{email}</td>
              <td className="px-3 py-1.5 text-end tabular-nums">{amount}</td>
              <td className="py-1.5 pe-2">
                <Menu>
                  <MenuTrigger
                    render={
                      <Button
                        aria-label={`Actions for ${email}`}
                        intent="ghost"
                        size="icon-sm"
                      />
                    }
                  >
                    <DotsThreeIcon />
                  </MenuTrigger>
                  <MenuPopup>
                    <MenuItem>View receipt</MenuItem>
                    <MenuItem>Copy email</MenuItem>
                    <MenuSeparator />
                    <MenuItem intent="danger">Refund</MenuItem>
                  </MenuPopup>
                </Menu>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
