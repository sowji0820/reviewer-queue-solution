# Implementation Notes

### Assumptions
- I assumed the "Current User" is hardcoded to `alex` as per instructions.
- I treated the JSON file as a local state store; in a real app, this would be an API call.

### Tradeoffs
- **In-Memory State:** Since persistence wasn't required, I used React `useState`. 
- **Tailwind for Speed:** Used Tailwind to quickly build a layout that handles long text (summaries) and clear action buttons.
- **Sorting Logic:** I implemented the sorting logic inside a `useMemo` hook to ensure the queue updates immediately when an item's status changes.

### Future Improvements
- **Optimistic UI:** Currently, the screen "blinks" as the item disappears from the queue. I'd add a transition animation.
- **Notes Feature:** Add a text area to allow the reviewer to leave a note before approving/rejecting.
- **Persistence:** Move the logic to a Node/Express backend with SQLite.