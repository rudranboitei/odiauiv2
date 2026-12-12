import { AnimatedTodo } from "@/components/ui/animated-todo"

const items = [
  { id: "testing", label: "Organize a user testing session" },
  { id: "review", label: "Prepare designs for client review" },
  { id: "meditate", label: "15-minute meditation" },
]

export default function AnimatedTodoDemo() {
  return (
    <div className="grid min-h-80 place-items-center bg-neutral-100 p-6 dark:bg-neutral-950">
      <AnimatedTodo defaultItems={items} className="min-h-36 w-72" />
    </div>
  )
}
