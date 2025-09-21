
export interface Vector2D {
  x: number;
  y: number;
}

export interface GameObject {
  id: number;
  position: Vector2D;
  size: {
    width: number;
    height: number;
  };
}

export interface PlayerState {
  position: Vector2D;
  velocity: Vector2D;
  isGrounded: boolean;
  isFacingRight: boolean;
}

export type KeysPressed = {
  [key: string]: boolean;
};
