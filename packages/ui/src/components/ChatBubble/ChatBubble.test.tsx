import { render, screen } from "@testing-library/react";
import { ChatBubble, ChatBubbleFooter, ChatBubbleHeader, ChatBubbleMessage } from "./ChatBubble";

describe("ChatBubble", () => {
  it("merender header, pesan, dan footer", () => {
    render(
      <ChatBubble placement="end">
        <ChatBubbleHeader>Ayu</ChatBubbleHeader>
        <ChatBubbleMessage variant="primary">Halo!</ChatBubbleMessage>
        <ChatBubbleFooter>09:00</ChatBubbleFooter>
      </ChatBubble>
    );
    expect(screen.getByText("Ayu")).toBeInTheDocument();
    expect(screen.getByText("Halo!")).toBeInTheDocument();
    expect(screen.getByText("09:00")).toBeInTheDocument();
  });

  it("meneruskan ref, className, dan atribut", () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<ChatBubble ref={ref} className="x" data-testid="c" />);
    expect(ref.current).toHaveClass("x");
    expect(screen.getByTestId("c")).toBe(ref.current);
  });
});
