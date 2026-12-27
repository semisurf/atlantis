"use client"

import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactElement,
} from "react"
import { ArrowDown, ThumbsDown, ThumbsUp } from "lucide-react"

import { cn } from "@/lib/utils"
import { useAutoScroll } from "../hooks/use-auto-scroll"
import { Button } from "./button"
import { type Message, type MessagePart } from "./chat-message"
import { CopyButton } from "./copy-button"
import { MessageInput } from "./message-input"
import { MessageList } from "./message-list"
import { PromptSuggestions } from "./prompt-suggestions"

interface ChatPropsBase {
  handleSubmit: (
    event?: { preventDefault?: () => void },
    options?: { experimental_attachments?: FileList }
  ) => void
  messages: Array<Message>
  input: string
  className?: string
  handleInputChange: React.ChangeEventHandler<HTMLTextAreaElement>
  isGenerating: boolean
  stop?: () => void
  onRateResponse?: (
    messageId: string,
    rating: "thumbs-up" | "thumbs-down"
  ) => void
  setMessages?: (messages: Message[]) => void
  transcribeAudio?: (blob: Blob) => Promise<string>
  welcome?: React.ReactNode
  notice?: React.ReactNode
}

interface ChatPropsWithoutSuggestions extends ChatPropsBase {
  append?: never
  suggestions?: never
}

interface ChatPropsWithSuggestions extends ChatPropsBase {
  append: (message: { role: "user"; content: string }) => void
  suggestions: string[]
}

type ChatProps = ChatPropsWithoutSuggestions | ChatPropsWithSuggestions

export function Chat({
  messages,
  handleSubmit,
  input,
  handleInputChange,
  stop,
  isGenerating,
  append,
  suggestions,
  className,
  onRateResponse,
  setMessages,
  transcribeAudio,
  welcome,
  notice,
}: ChatProps) {
  const lastMessage = messages.at(-1)
  const isEmpty = messages.length === 0
  const isTyping = isGenerating && lastMessage?.role === "user"

  const messagesRef = useRef(messages)
  useEffect(() => {
    messagesRef.current = messages
  }, [messages])

  // Enhanced stop function that marks pending tool calls as cancelled
  const handleStop = useCallback(() => {
    stop?.()

    if (!setMessages) return

    const latestMessages = [...messagesRef.current]
    const lastAssistantMessage = latestMessages.findLast(
      (m) => m.role === "assistant"
    )

    if (!lastAssistantMessage) return

    let needsUpdate = false
    let updatedMessage = { ...lastAssistantMessage }

    if (lastAssistantMessage.toolInvocations) {
      const updatedToolInvocations = lastAssistantMessage.toolInvocations.map(
        (toolInvocation) => {
          if (toolInvocation.state === "call") {
            needsUpdate = true
            return {
              ...toolInvocation,
              state: "result",
              result: {
                content: "Tool execution was cancelled",
                __cancelled: true, // Special marker to indicate cancellation
              },
            } as const
          }
          return toolInvocation
        }
      )

      if (needsUpdate) {
        updatedMessage = {
          ...updatedMessage,
          toolInvocations: updatedToolInvocations,
        }
      }
    }

    if (lastAssistantMessage.parts && lastAssistantMessage.parts.length > 0) {
      const updatedParts = lastAssistantMessage.parts.map((part): MessagePart => {
        if (
          part.type === "tool-invocation" &&
          part.toolInvocation.state === "call"
        ) {
          needsUpdate = true
          return {
            ...part,
            toolInvocation: {
              ...part.toolInvocation,
              state: "result",
              result: {
                content: "Tool execution was cancelled",
                __cancelled: true,
              },
            },
          } as const
        }
        return part
      })

      if (needsUpdate) {
        updatedMessage = {
          ...updatedMessage,
          parts: updatedParts,
        }
      }
    }

    if (needsUpdate) {
      const messageIndex = latestMessages.findIndex(
        (m) => m.id === lastAssistantMessage.id
      )
      if (messageIndex !== -1) {
        latestMessages[messageIndex] = updatedMessage
        setMessages(latestMessages)
      }
    }
  }, [stop, setMessages, messagesRef])

  const messageOptions = useCallback(
    (message: Message) => ({
      actions: onRateResponse ? (
        <>
          <div className="border-r pr-1">
            <CopyButton
              content={message.content}
              copyMessage="Copied response to clipboard!"
            />
          </div>
          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6"
            onClick={() => onRateResponse(message.id, "thumbs-up")}
          >
            <ThumbsUp className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6"
            onClick={() => onRateResponse(message.id, "thumbs-down")}
          >
            <ThumbsDown className="h-4 w-4" />
          </Button>
        </>
      ) : (
        <CopyButton
          content={message.content}
          copyMessage="Copied response to clipboard!"
        />
      ),
    }),
    [onRateResponse]
  )

  return (
    <ChatContainer className={className}>
      {isEmpty && (welcome || (append && suggestions)) ? (
        <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-col justify-center gap-6 overflow-y-auto px-4 sm:px-8">
          {welcome}
          {append && suggestions ? (
            <PromptSuggestions
              label="Try these prompts ✨"
              append={append}
              suggestions={suggestions}
            />
          ) : null}
        </div>
      ) : null}

      {messages.length > 0 ? (
        <ChatMessages messages={messages}>
          <MessageList
            messages={messages}
            isTyping={isTyping}
            messageOptions={messageOptions}
          />
        </ChatMessages>
      ) : null}

      {/* Pinned to the bottom of the window. It draws the box's rounded
          bottom edge and the 1rem console gap below it, so the input stays
          in one place while the page scrolls. */}
      <div className="sticky bottom-0 -mx-px mt-auto bg-stone-100">
        <div className="rounded-b-xl border-x border-b bg-background">
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 px-4 pt-2 pb-6 sm:px-8">
            {notice}
            <ChatForm
              isPending={isGenerating || isTyping}
              handleSubmit={handleSubmit}
            >
              {({ files, setFiles }) => (
                <MessageInput
                  value={input}
                  onChange={handleInputChange}
                  allowAttachments
                  files={files}
                  setFiles={setFiles}
                  stop={handleStop}
                  isGenerating={isGenerating}
                  transcribeAudio={transcribeAudio}
                />
              )}
            </ChatForm>
          </div>
        </div>
        <div className="h-4" />
      </div>
    </ChatContainer>
  )
}
Chat.displayName = "Chat"

export function ChatMessages({
  messages,
  children,
}: React.PropsWithChildren<{
  messages: Message[]
}>) {
  const {
    containerRef,
    scrollToBottom,
    handleScroll,
    shouldAutoScroll,
    handleTouchStart,
  } = useAutoScroll([messages])

  return (
    <div
      className="grid grid-cols-1 overflow-y-auto pb-4"
      ref={containerRef}
      onScroll={handleScroll}
      onTouchStart={handleTouchStart}
    >
      <div className="mx-auto w-full max-w-3xl px-4 pt-6 [grid-column:1/1] [grid-row:1/1] sm:px-8">
        {children}
      </div>

      {!shouldAutoScroll && (
        <div className="pointer-events-none flex flex-1 items-end justify-end [grid-column:1/1] [grid-row:1/1]">
          <div className="sticky bottom-0 left-0 flex w-full justify-end">
            <Button
              onClick={scrollToBottom}
              className="pointer-events-auto h-8 w-8 rounded-full ease-in-out animate-in fade-in-0 slide-in-from-bottom-1"
              size="icon"
              variant="ghost"
            >
              <ArrowDown className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export const ChatContainer = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("grid max-h-full w-full grid-rows-[1fr_auto]", className)}
      {...props}
    />
  )
})
ChatContainer.displayName = "ChatContainer"

interface ChatFormProps {
  className?: string
  isPending: boolean
  handleSubmit: (
    event?: { preventDefault?: () => void },
    options?: { experimental_attachments?: FileList }
  ) => void
  children: (props: {
    files: File[] | null
    setFiles: React.Dispatch<React.SetStateAction<File[] | null>>
  }) => ReactElement
}

export const ChatForm = forwardRef<HTMLFormElement, ChatFormProps>(
  ({ children, handleSubmit, className }, ref) => {
    const [files, setFiles] = useState<File[] | null>(null)

    const onSubmit = (event: React.FormEvent) => {
      if (!files) {
        handleSubmit(event)
        return
      }

      const fileList = createFileList(files)
      handleSubmit(event, { experimental_attachments: fileList })
      setFiles(null)
    }

    return (
      <form ref={ref} onSubmit={onSubmit} className={className}>
        {children({ files, setFiles })}
      </form>
    )
  }
)
ChatForm.displayName = "ChatForm"

function createFileList(files: File[] | FileList): FileList {
  const dataTransfer = new DataTransfer()
  for (const file of Array.from(files)) {
    dataTransfer.items.add(file)
  }
  return dataTransfer.files
}

const CHAT_ENDPOINT = "/api/chat"

const GREETINGS = [
  "What can I help you with today?",
  "What would you like to explore?",
  "What are we building today?",
  "What would you like to accomplish?",
  "Where shall we begin?",
]

// One greeting per page open. It is picked in the browser (never during
// prerender) and cleared on unmount, so the next visit gets a new pick.
let greeting: string | null = null
const subscribeGreeting = () => () => {}
const getGreeting = () =>
  (greeting ??= GREETINGS[Math.floor(Math.random() * GREETINGS.length)])
const getServerGreeting = () => null

function Welcome() {
  const text = useSyncExternalStore(
    subscribeGreeting,
    getGreeting,
    getServerGreeting
  )

  useEffect(
    () => () => {
      greeting = null
    },
    []
  )

  return (
    <h1
      className={cn(
        "text-center text-2xl font-semibold",
        text ? "duration-500 animate-in fade-in-0" : "invisible"
      )}
    >
      {text ?? GREETINGS[0]}
    </h1>
  )
}

// Friendly replies shown in the chat when the agent can't answer.
const ERROR_REPLY = {
  offline:
    "I couldn't connect just now. Please check your internet connection and try again.",
  busy: "I'm getting a lot of requests right now. Please wait a moment and try again.",
  empty:
    "Sorry, I didn't get a response that time. Please try sending your message again.",
  unavailable:
    "Sorry, I'm not able to respond right now. Please try again in a moment.",
}

// Error replies use this id prefix so they are never sent back as history.
const ERROR_ID_PREFIX = "error-"

class ReplyError extends Error {}

function replyErrorFor(status: number): ReplyError {
  return new ReplyError(
    status === 429 ? ERROR_REPLY.busy : ERROR_REPLY.unavailable
  )
}

export function ChatSession({ chatId }: { chatId?: string }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const chatIdRef = useRef(chatId ?? null)
  const controllerRef = useRef<AbortController | null>(null)

  const atBottomRef = useRef(true)
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => () => controllerRef.current?.abort(), [])

  // The page scrolls, so track whether the reader is at the bottom. New
  // messages only pull the page down when they were.
  useEffect(() => {
    const onScroll = () => {
      const { scrollHeight } = document.documentElement
      atBottomRef.current =
        window.innerHeight + window.scrollY >= scrollHeight - 80
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Follow every height change (new messages, streamed text, the typing
  // indicator) while the reader is at the bottom.
  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const observer = new ResizeObserver(() => {
      if (atBottomRef.current) {
        window.scrollTo({ top: document.documentElement.scrollHeight })
      }
    })
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  async function request(history: Message[]) {
    const id = chatIdRef.current
    if (!id) return
    const controller = new AbortController()
    controllerRef.current = controller
    const replyId = crypto.randomUUID()
    setIsGenerating(true)

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatId: id,
          messages: history
            .filter((m) => !m.id.startsWith(ERROR_ID_PREFIX))
            .map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      })
      if (!res.ok) throw replyErrorFor(res.status)
      if (!res.body) throw new ReplyError(ERROR_REPLY.empty)

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let reply = ""
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        reply += decoder.decode(value, { stream: true })
        const content = reply
        setMessages((prev) => {
          const rest = prev.filter((m) => m.id !== replyId)
          return [...rest, { id: replyId, role: "assistant", content }]
        })
      }
      reply += decoder.decode()
      if (!reply.trim()) throw new ReplyError(ERROR_REPLY.empty)
    } catch (err) {
      if (controller.signal.aborted) return
      const content =
        err instanceof ReplyError
          ? err.message
          : err instanceof TypeError
            ? ERROR_REPLY.offline
            : ERROR_REPLY.unavailable
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== replyId),
        { id: `${ERROR_ID_PREFIX}${replyId}`, role: "assistant", content },
      ])
    } finally {
      if (controllerRef.current === controller) {
        controllerRef.current = null
        setIsGenerating(false)
      }
    }
  }

  function handleSubmit(event?: { preventDefault?: () => void }) {
    event?.preventDefault?.()
    const content = input.trim()
    if (!content || isGenerating) return

    if (!chatIdRef.current) {
      chatIdRef.current = crypto.randomUUID()
      window.history.replaceState(
        null,
        "",
        `/console/chat/${chatIdRef.current}`
      )
    }

    const history: Message[] = [
      ...messages,
      { id: crypto.randomUUID(), role: "user", content },
    ]
    // Sending always brings the reader to the latest message.
    atBottomRef.current = true
    setMessages(history)
    setInput("")
    void request(history)
  }

  function stop() {
    controllerRef.current?.abort()
    controllerRef.current = null
    setIsGenerating(false)
  }

  return (
    <div
      ref={boxRef}
      className="-mb-4 flex min-h-[calc(100vh-1rem)] flex-col rounded-t-xl border border-b-0 bg-white"
    >
      <Chat
        className="flex-1"
        welcome={<Welcome />}
        messages={messages}
        setMessages={setMessages}
        input={input}
        handleInputChange={(e) => setInput(e.target.value)}
        handleSubmit={handleSubmit}
        isGenerating={isGenerating}
        stop={stop}
      />
    </div>
  )
}
