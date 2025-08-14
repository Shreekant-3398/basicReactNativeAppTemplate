import { useCallback, useState } from "react";
import { ScrollView, RefreshControl } from "react-native";

export interface PullToRefreshWrapperInterface {
  children: React.ReactNode;
  onRefresh?: () => void | Promise<void>;
  refreshing?: boolean;
  enabled?: boolean;
  contentContainerStyle?: any;
  keyboardShouldPersistTaps?: "handled" | "always" | "never";
}

const PullToRefreshWrapper: React.FC<PullToRefreshWrapperInterface> = ({
  children,
  onRefresh: onRefreshProp,
  refreshing: refreshingProp,
  enabled = true,
  contentContainerStyle,
  keyboardShouldPersistTaps = "handled",
}) => {
  const [refreshing, setRefreshing] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);

  const onRefresh = useCallback(async () => {
    if (onRefreshProp) {
      setRefreshing(true);
      try {
        await onRefreshProp();
      } finally {
        setRefreshing(false);
      }
    } else {
      // Fallback behavior if no onRefresh prop is provided
      setRefreshing(true);
      setTimeout(() => {
        setRefreshing(false);
      }, 1000);
    }
  }, [onRefreshProp]);

  const isRefreshing =
    refreshingProp !== undefined ? refreshingProp : refreshing;
  const isEnabled = enabled && isAtTop;

  return (
    <ScrollView
      contentContainerStyle={contentContainerStyle || { flexGrow: 1 }}
      keyboardShouldPersistTaps={keyboardShouldPersistTaps}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          enabled={isEnabled}
        />
      }
      onScroll={({ nativeEvent }) => {
        setIsAtTop(nativeEvent.contentOffset.y <= 0);
      }}
      scrollEventThrottle={16}
    >
      {children}
    </ScrollView>
  );
};

export default PullToRefreshWrapper;
