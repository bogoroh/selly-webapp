import { EmojiPicker } from "frimousse";

export function MyEmojiPicker() {
  return (
    <EmojiPicker.Root className='bg-bg-chat-modal scrollbar-thin'>
      <EmojiPicker.Search />
      <EmojiPicker.Viewport className='scrollbar-thin'>
        <EmojiPicker.Loading>Loading…</EmojiPicker.Loading>
        <EmojiPicker.Empty>No emoji found.</EmojiPicker.Empty>
        <EmojiPicker.List className='h-[200px] scrollbar-thin' />
      </EmojiPicker.Viewport>
    </EmojiPicker.Root>
  );
}
