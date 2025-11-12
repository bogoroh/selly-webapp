import Message from "@/components/common/chat/Message";

export type NotificationType = "sale" | "shipping_status" | "message";

export type ShippingStatus = {
  from: string;
  to: string;
  fromLabel?: string;
  toLabel?: string;
};

export type NotificationAction = {
  id: string;
  label: string;
  type: "primary" | "secondary";
  onClick?: () => void;
};

export type Notification = {
  id: string;
  type: NotificationType;
  unread: boolean;
  archived: boolean;
  platform: string; // e.g., "ebay", "amazon", "mercari", "ups"
  platformImage: string;
  title: string;
  time: string;
  timestamp: Date;

  // For shipping status notifications
  shippingStatus?: ShippingStatus;

  // For message notifications
  messagePreview?: string;
  senderName?: string;

  // Actions
  actions?: NotificationAction[];
};

export type NotificationGroup = {
  date: string; // "Today", "Yesterday", "Monday", etc.
  count: number;
  notifications: Notification[];
};

// Sample data structure
export const sampleNotifications: NotificationGroup[] = [
  {
    date: "Today",
    count: 3,
    notifications: [
      {
        id: "1",
        type: "sale",
        unread: true,
        archived: false,
        platform: "mercari",
        platformImage: "/icons/marketplace/mercari.svg",
        title: "You have made a sale",
        time: "2 hours ago",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        actions: [
          {
            id: "ignore",
            label: "Ignore",
            type: "secondary",
          },
          {
            id: "print",
            label: "Print Label",
            type: "primary",
          },
        ],
      },
      {
        id: "2",
        type: "shipping_status",
        unread: true,
        archived: false,
        platform: "ups",
        platformImage: "/icons/marketplace/ups.svg",
        title: "Shipping status has changed",
        time: "3 hours ago",
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        shippingStatus: {
          from: "in_transit",
          to: "delivered",
          fromLabel: "In Transit",
          toLabel: "Delivered",
        },
      },
      {
        id: "3",
        type: "message",
        unread: true,
        archived: false,
        platform: "ebay",
        platformImage: "/icons/marketplace/ebay.svg",
        title: "santos kling has sent a message",
        senderName: "santos kling",
        time: "5 hours ago",
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        messagePreview:
          "Lorem ipsum dolor sit amet consectetur. Metus eget morbi feugiat duis.",
        actions: [
          {
            id: "ignore",
            label: "Ignore",
            type: "secondary",
          },
          {
            id: "respond",
            label: "Respond",
            type: "primary",
          },
        ],
      },
    ],
  },
  {
    date: "Yesterday",
    count: 3,
    notifications: [
      {
        id: "4",
        type: "sale",
        unread: false,
        archived: true,
        platform: "amazon",
        platformImage: "/icons/marketplace/amazon.svg",
        title: "You have made a sale",
        time: "Yesterday at 3:45 PM",
        timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000),
        actions: [
          {
            id: "ignore",
            label: "Ignore",
            type: "secondary",
          },
          {
            id: "print",
            label: "Print Label",
            type: "primary",
          },
        ],
      },
      {
        id: "5",
        type: "shipping_status",
        unread: true,
        archived: false,
        platform: "fedex",
        platformImage: "/icons/marketplace/fedex.svg",
        title: "Shipping status has changed",
        time: "Yesterday at 1:20 PM",
        timestamp: new Date(Date.now() - 22 * 60 * 60 * 1000),
        shippingStatus: {
          from: "awaiting_pickup",
          to: "in_transit",
          fromLabel: "Awaiting Pickup",
          toLabel: "In Transit",
        },
      },
      {
        id: "6",
        type: "message",
        unread: true,
        archived: false,
        platform: "mercari",
        platformImage: "/icons/marketplace/mercari.svg",
        title: "john_doe23 has sent a message",
        senderName: "john_doe23",
        time: "Yesterday at 10:15 AM",
        timestamp: new Date(Date.now() - 25 * 60 * 60 * 1000),
        messagePreview:
          "Hi, is this item still available? I'm interested in purchasing it.",
        actions: [
          {
            id: "ignore",
            label: "Ignore",
            type: "secondary",
          },
          {
            id: "respond",
            label: "Respond",
            type: "primary",
          },
        ],
      },
    ],
  },
  {
    date: "Monday",
    count: 3,
    notifications: [
      {
        id: "7",
        type: "sale",
        unread: true,
        archived: false,
        platform: "ebay",
        platformImage: "/icons/marketplace/ebay.svg",
        title: "You have made a sale",
        time: "Monday at 6:30 PM",
        timestamp: new Date(Date.now() - 68 * 60 * 60 * 1000),
        actions: [
          {
            id: "ignore",
            label: "Ignore",
            type: "secondary",
          },
          {
            id: "print",
            label: "Print Label",
            type: "primary",
          },
        ],
      },
      {
        id: "8",
        type: "shipping_status",
        unread: true,
        archived: false,
        platform: "ups",
        platformImage: "/icons/marketplace/ups.svg",
        title: "Shipping status has changed",
        time: "Monday at 2:45 PM",
        timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000),
        shippingStatus: {
          from: "order_placed",
          to: "awaiting_pickup",
          fromLabel: "Order Placed",
          toLabel: "Awaiting Pickup",
        },
      },
      {
        id: "9",
        type: "message",
        unread: true,
        archived: false,
        platform: "amazon",
        platformImage: "/icons/marketplace/amazon.svg",
        title: "buyer_mike has sent a message",
        senderName: "buyer_mike",
        time: "Monday at 11:00 AM",
        timestamp: new Date(Date.now() - 76 * 60 * 60 * 1000),
        messagePreview:
          "Thank you for the quick shipping! The item arrived in perfect condition.",
        actions: [
          {
            id: "ignore",
            label: "Ignore",
            type: "secondary",
          },
          {
            id: "respond",
            label: "Respond",
            type: "primary",
          },
        ],
      },
    ],
  },
];

// chat list data
export const chatListData = [
  {
    platform: "mecari",
    user_image: "receiver.jpg",
    user_name: "Armin Mhmdi",
    unread: true,
    messages: [
      {
        id: "1",
        user: "receiver",
        time_sent: "12:00",
        message:
          "Hi! I saw the sneakers you posted. Are they available in size 10?",
        read: false,
      },
      {
        id: "2",
        user: "sender",
        time_sent: "12:02",
        message:
          "Hey there! Yes, we have them in size 10. Are you interested in a specific color?",
        read: false,
      },
      {
        id: "3",
        user: "receiver",
        time_sent: "12:04",
        message: "Perfect! Do you have them in black?",
        read: false,
      },
      {
        id: "4",
        user: "sender",
        time_sent: "12:06",
        message:
          "Yes, we do! Black is in stock. Just to confirm, these are the latest model with a reinforced sole and breathable fabric. They’re really popular right now!",
        read: false,
      },
    ],
    product_image: "product_image.png",
  },
  {
    platform: "ebay",
    user_image: "john_doe.jpg",
    user_name: "Budiman",
    unread: false,
    messages: [
      {
        id: "1",
        user: "receiver",
        time_sent: "12:00",
        message:
          "Hi! I saw the sneakers you posted. Are they available in size 10?",
        read: false,
      },
      {
        id: "2",
        user: "sender",
        time_sent: "12:02",
        message:
          "Hey there! Yes, we have them in size 10. Are you interested in a specific color?",
        read: false,
      },
      {
        id: "3",
        user: "receiver",
        time_sent: "12:04",
        message: "Perfect! Do you have them in black?",
        read: false,
      },
      {
        id: "4",
        user: "sender",
        time_sent: "12:06",
        message:
          "Yes, we do! Black is in stock. Just to confirm, these are the latest model with a reinforced sole and breathable fabric. They’re really popular right now!",
        read: false,
      },
    ],
    product_image: "product_image.png",
  },
  {
    platform: "mecari",
    user_image: "john_doe.jpg",
    user_name: "Pinwheel",
    messages: [
      {
        id: "1",
        user: "receiver",
        time_sent: "12:00",
        message:
          "Hi! I saw the sneakers you posted. Are they available in size 10?",
        read: false,
      },
      {
        id: "2",
        user: "sender",
        time_sent: "12:02",
        message:
          "Hey there! Yes, we have them in size 10. Are you interested in a specific color?",
        read: false,
      },
      {
        id: "3",
        user: "receiver",
        time_sent: "12:04",
        message: "Perfect! Do you have them in black?",
        read: false,
      },
      {
        id: "4",
        user: "sender",
        time_sent: "12:06",
        message:
          "Yes, we do! Black is in stock. Just to confirm, these are the latest model with a reinforced sole and breathable fabric. They’re really popular right now!",
        read: false,
      },
    ],
    product_image: "product_image.png",
  },
  {
    platform: "facebook",
    user_image: "receiver.jpg",
    user_name: "Johnson",
    messages: [
      {
        id: "1",
        user: "receiver",
        time_sent: "12:00",
        message:
          "Hi! I saw the sneakers you posted. Are they available in size 10?",
        read: false,
      },
      {
        id: "2",
        user: "sender",
        time_sent: "12:02",
        message:
          "Hey there! Yes, we have them in size 10. Are you interested in a specific color?",
        read: false,
      },
      {
        id: "3",
        user: "receiver",
        time_sent: "12:04",
        message: "Perfect! Do you have them in black?",
        read: false,
      },
      {
        id: "4",
        user: "sender",
        time_sent: "12:06",
        message:
          "Yes, we do! Black is in stock. Just to confirm, these are the latest model with a reinforced sole and breathable fabric. They’re really popular right now!",
        read: false,
      },
    ],
    product_image: "product_image.png",
  },
  {
    platform: "facebook",
    user_image: "receiver.jpg",
    user_name: "Budiman",
    messages: [
      {
        id: "1",
        user: "receiver",
        time_sent: "12:00",
        message:
          "Hi! I saw the sneakers you posted. Are they available in size 10?",
        read: false,
      },
      {
        id: "2",
        user: "sender",
        time_sent: "12:02",
        message:
          "Hey there! Yes, we have them in size 10. Are you interested in a specific color?",
        read: false,
      },
      {
        id: "3",
        user: "receiver",
        time_sent: "12:04",
        message: "Perfect! Do you have them in black?",
        read: false,
      },
      {
        id: "4",
        user: "sender",
        time_sent: "12:06",
        message:
          "Yes, we do! Black is in stock. Just to confirm, these are the latest model with a reinforced sole and breathable fabric. They’re really popular right now!",
        read: false,
      },
    ],
    product_image: "product_image.png",
  },
  {
    platform: "facebook",
    user_image: "receiver.jpg",
    user_name: "Johnson",
    messages: [
      {
        id: "1",
        user: "receiver",
        time_sent: "12:00",
        message:
          "Hi! I saw the sneakers you posted. Are they available in size 10?",
        read: false,
      },
      {
        id: "2",
        user: "sender",
        time_sent: "12:02",
        message:
          "Hey there! Yes, we have them in size 10. Are you interested in a specific color?",
        read: false,
      },
      {
        id: "3",
        user: "receiver",
        time_sent: "12:04",
        message: "Perfect! Do you have them in black?",
        read: false,
      },
      {
        id: "4",
        user: "sender",
        time_sent: "12:06",
        message:
          "Yes, we do! Black is in stock. Just to confirm, these are the latest model with a reinforced sole and breathable fabric. They’re really popular right now!",
        read: false,
      },
    ],
    product_image: "product_image.png",
  },
  {
    platform: "facebook",
    user_image: "receiver.jpg",
    user_name: "Johnson",
    messages: [
      {
        id: "1",
        user: "receiver",
        time_sent: "12:00",
        message:
          "Hi! I saw the sneakers you posted. Are they available in size 10?",
        read: false,
      },
      {
        id: "2",
        user: "sender",
        time_sent: "12:02",
        message:
          "Hey there! Yes, we have them in size 10. Are you interested in a specific color?",
        read: false,
      },
      {
        id: "3",
        user: "receiver",
        time_sent: "12:04",
        message: "Perfect! Do you have them in black?",
        read: false,
      },
      {
        id: "4",
        user: "sender",
        time_sent: "12:06",
        message:
          "Yes, we do! Black is in stock. Just to confirm, these are the latest model with a reinforced sole and breathable fabric. They’re really popular right now!",
        read: false,
      },
      {
        id: "5",
        user: "receiver",
        time_sent: "12:00",
        message:
          "Hi! I saw the sneakers you posted. Are they available in size 10?",
        read: false,
      },
      {
        id: "6",
        user: "sender",
        time_sent: "12:02",
        message:
          "Hey there! Yes, we have them in size 10. Are you interested in a specific color?",
        read: false,
      },
      {
        id: "7",
        user: "receiver",
        time_sent: "12:04",
        message: ".",
        read: false,
      },
      {
        id: "8",
        user: "sender",
        time_sent: "12:06",
        message: ".",
        read: false,
      },
    ],
    product_image: "product_image.png",
  },
];
