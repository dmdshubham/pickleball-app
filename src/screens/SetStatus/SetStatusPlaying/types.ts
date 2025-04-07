export interface SetStatusPlayingProps {
  onCourtSelect?: (arg0: string | null) => void;
  setVisibility: () => void;
  visibility: boolean;
}

export interface SetStatusProps {
  route: { params: { fromActionButton?: boolean } };
}
