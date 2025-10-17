#import <UIKit/UIKit.h>

// Conditionally import React headers if available
#if defined(__has_include)
  #if __has_include("React/RCTAppDelegate.h")
    #import <React/RCTAppDelegate.h>
    #import <React/RCTBundleURLProvider.h>

    @interface AppDelegate : RCTAppDelegate
    @end

    @implementation AppDelegate

    - (instancetype)init
    {
      if (self = [super init]) {
        self.moduleName = @"main";   // JS entrypoint
        self.initialProps = @{};
      }
      return self;
    }

    @end

  #else
    // Fallback: Build without React headers so the project compiles.
    // You likely need to run `pod install` in the ios directory and open the `.xcworkspace`.
    // This minimal AppDelegate lets the app compile; it won't boot React Native.
    @interface AppDelegate : UIResponder <UIApplicationDelegate>
    @property (strong, nonatomic) UIWindow *window;
    @end

    @implementation AppDelegate
    @end
  #endif
#else
  // Compiler doesn't support __has_include; default to UIKit-only fallback
  @interface AppDelegate : UIResponder <UIApplicationDelegate>
  @property (strong, nonatomic) UIWindow *window;
  @end

  @implementation AppDelegate
  @end
#endif

int main(int argc, char * argv[]) {
  @autoreleasepool {
    return UIApplicationMain(argc, argv, nil, NSStringFromClass([AppDelegate class]));
  }
}
