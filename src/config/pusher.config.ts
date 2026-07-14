import {
  NEXT_PUBLIC_PUSHER_APP_CLUSTER,
  NEXT_PUBLIC_PUSHER_APP_KEY,
} from "@/constants/env.constants";
import Pusher from "pusher-js";

export const pusher = new Pusher(NEXT_PUBLIC_PUSHER_APP_KEY, {
  cluster: NEXT_PUBLIC_PUSHER_APP_CLUSTER,
});
