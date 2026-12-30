import {
  GithubLogoIcon,
  GoogleLogoIcon,
  MinusIcon,
  PlusIcon,
} from "@phosphor-icons/react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Field,
  FieldLabel,
  Input,
  LineChart,
  Radio,
  RadioGroup,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  Stat,
  Switch,
  Textarea,
} from "@byearlybird/ui";
import { useState } from "react";

import { Avatar } from "./avatar";
import { CardHeading } from "./card-heading";
import { Conversation } from "./conversation";
import type { ChatMessage } from "./conversation";
import { PaymentsTable } from "./payments-table";

export function Cards() {
  return (
    <div className="@container">
      <div className="grid items-start gap-4 @5xl:grid-cols-3">
        <div className="grid items-start gap-4 @2xl:grid-cols-2 @5xl:col-span-2">
          <div className="grid gap-4">
            <Stat
              label="Total revenue"
              value="$15,231.89"
              detail="▲ 20.1% vs last month"
            />
            <UpgradeCard />
          </div>
          <div className="grid gap-4">
            <Stat
              label="Subscriptions"
              value="2,350"
              detail="▲ 18.4% vs last month"
            />
            <CreateAccountCard />
            <ChatCard />
          </div>
          <PaymentsCard />
        </div>
        <div className="grid items-start gap-4 @2xl:grid-cols-2 @5xl:grid-cols-1">
          <GoalCard />
          <ExerciseCard />
          <NotificationsCard />
          <TeamCard />
        </div>
      </div>
    </div>
  );
}

const plans = [
  { value: "starter", name: "Starter", detail: "For small teams" },
  { value: "pro", name: "Pro", detail: "More storage and seats" },
];

function UpgradeCard() {
  return (
    <Card>
      <CardHeading
        title="Upgrade your plan"
        description="You're on the free plan. Upgrade to unlock every feature."
      />
      <CardContent className="flex flex-col gap-4">
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input autoComplete="off" placeholder="Robin Wren" />
        </Field>
        <Field>
          <FieldLabel>Billing email</FieldLabel>
          <Input
            autoComplete="off"
            placeholder="robin@example.com"
            type="email"
          />
        </Field>
        <RadioGroup
          aria-label="Plan"
          className="grid grid-cols-2 gap-3"
          defaultValue="starter"
        >
          {plans.map(({ value, name, detail }) => (
            <label
              key={value}
              className="flex items-start gap-2 rounded-content border border-border p-3 text-label text-text has-data-checked:border-border-strong has-data-checked:bg-surface-hover"
            >
              <Radio value={value} />
              <span className="flex flex-col">
                <span className="font-medium">{name}</span>
                <span className="text-caption text-text-muted">{detail}</span>
              </span>
            </label>
          ))}
        </RadioGroup>
        <Field>
          <FieldLabel>Notes</FieldLabel>
          <Textarea placeholder="Anything we should know?" />
        </Field>
        <div className="flex flex-col gap-2 text-label text-text">
          <label className="flex items-center gap-2">
            <Checkbox />I agree to the terms
          </label>
          <label className="flex items-center gap-2">
            <Checkbox defaultChecked />
            Send me product news
          </label>
        </div>
        <div className="flex justify-between gap-3">
          <Button intent="secondary" size="sm">
            Cancel
          </Button>
          <Button size="sm">Upgrade plan</Button>
        </div>
      </CardContent>
    </Card>
  );
}

const notifications = [
  { name: "Mentions", detail: "When someone names you", isOn: true },
  { name: "Weekly summary", detail: "Every Monday morning", isOn: true },
  { name: "Product news", detail: "New features and offers", isOn: false },
];

function NotificationsCard() {
  return (
    <Card>
      <CardHeading title="Notifications" />
      <CardContent className="flex flex-col gap-4">
        {notifications.map(({ name, detail, isOn }) => (
          <label
            key={name}
            className="flex items-center justify-between gap-4 text-label text-text"
          >
            <span className="flex flex-col">
              <span className="font-medium">{name}</span>
              <span className="text-caption text-text-muted">{detail}</span>
            </span>
            <Switch defaultChecked={isOn} />
          </label>
        ))}
      </CardContent>
    </Card>
  );
}

function CreateAccountCard() {
  return (
    <Card>
      <CardHeading
        title="Create an account"
        description="Use a service you know, or your email."
      />
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <Button intent="secondary" size="sm">
            <GithubLogoIcon />
            GitHub
          </Button>
          <Button intent="secondary" size="sm">
            <GoogleLogoIcon />
            Google
          </Button>
        </div>
        <p className="flex items-center gap-3 text-caption text-text-muted before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
          or
        </p>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input
            autoComplete="off"
            placeholder="you@example.com"
            type="email"
          />
        </Field>
        <Field>
          <FieldLabel>Password</FieldLabel>
          <Input autoComplete="new-password" type="password" />
        </Field>
        <Button>Create account</Button>
      </CardContent>
    </Card>
  );
}

const openingMessages: ChatMessage[] = [
  { from: "them", text: "Hi, how can I help you today?" },
  { from: "me", text: "I'm having trouble with my account." },
  { from: "them", text: "Sorry to hear that. What happens?" },
  { from: "me", text: "I can't sign in." },
];

function ChatCard() {
  const [messages, setMessages] = useState(openingMessages);

  return (
    <Card>
      <CardHeader className="flex-row items-center gap-3 pb-2">
        <Avatar name="Sofia Lark" />
        <div>
          <CardTitle>Sofia Lark</CardTitle>
          <CardDescription>Support</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Conversation
          messages={messages}
          onSend={(text) => setMessages([...messages, { from: "me", text }])}
        />
      </CardContent>
    </Card>
  );
}

const GOAL_STEP_KCAL = 10;
const MIN_GOAL_KCAL = 200;
const MAX_GOAL_KCAL = 500;
const dailyKcal = [400, 300, 200, 300, 200, 278, 189, 239, 300, 200, 278, 349];

function GoalCard() {
  const [goalKcal, setGoalKcal] = useState(350);

  return (
    <Card>
      <CardHeading
        title="Move goal"
        description="Set your daily activity goal."
      />
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-center gap-6">
          <Button
            aria-label="Lower goal"
            disabled={goalKcal <= MIN_GOAL_KCAL}
            intent="secondary"
            size="icon-sm"
            onClick={() => setGoalKcal(goalKcal - GOAL_STEP_KCAL)}
          >
            <MinusIcon />
          </Button>
          <p aria-live="polite" className="flex flex-col items-center">
            <span className="text-display text-text tabular-nums">
              {goalKcal}
            </span>
            <span className="text-caption uppercase">kcal/day</span>
          </p>
          <Button
            aria-label="Raise goal"
            disabled={goalKcal >= MAX_GOAL_KCAL}
            intent="secondary"
            size="icon-sm"
            onClick={() => setGoalKcal(goalKcal + GOAL_STEP_KCAL)}
          >
            <PlusIcon />
          </Button>
        </div>
        <div
          aria-label="Calories burned over the last 12 days"
          className="flex h-20 items-end gap-1.5"
          role="img"
        >
          {dailyKcal.map((kcal, day) => (
            <span
              key={day}
              className="flex-1 rounded-detail bg-action"
              style={{ height: `${(kcal / MAX_GOAL_KCAL) * 100}%` }}
            />
          ))}
        </div>
        <Button intent="secondary">Set goal</Button>
      </CardContent>
    </Card>
  );
}

function ExerciseCard() {
  return (
    <Card>
      <CardHeading
        title="Exercise minutes"
        description="The band is your usual range."
      />
      <CardContent>
        <LineChart
          aria-label="Exercise minutes, Monday to Sunday"
          values={[24, 18, 72, 38, 44, 36, 40]}
          min={0}
          max={80}
          ticks={[0, 20, 40, 60, 80]}
          band={[30, 45]}
          startLabel="Mon"
          endLabel="Sun"
        />
      </CardContent>
    </Card>
  );
}

function PaymentsCard() {
  return (
    <Card className="@2xl:col-span-2">
      <CardHeading title="Payments" description="Manage your payments." />
      <CardContent>
        <PaymentsTable />
      </CardContent>
    </Card>
  );
}

const roles = [
  { value: "owner", label: "Owner" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
];
const members = [
  { name: "Sofia Lark", email: "sofia@example.com", role: "owner" },
  { name: "Jackson Finch", email: "jackson@example.com", role: "editor" },
  { name: "Isla Heron", email: "isla@example.com", role: "viewer" },
];

function TeamCard() {
  return (
    <Card>
      <CardHeading
        title="Team members"
        description="Choose what each person can do."
      />
      <CardContent className="flex flex-col gap-4">
        {members.map(({ name, email, role }) => (
          <div key={email} className="flex items-center gap-3">
            <Avatar name={name} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-label font-medium text-text">
                {name}
              </p>
              <p className="truncate text-caption">{email}</p>
            </div>
            <div className="w-32 shrink-0">
              <Select items={roles} defaultValue={role}>
                <SelectTrigger aria-label={`Role of ${name}`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectPopup>
                  {roles.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
