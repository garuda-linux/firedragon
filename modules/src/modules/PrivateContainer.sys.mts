interface Container {
    userContextId: number;
}

const lazy = {} as {
    ContextualIdentityService: {
        _store: {
            getFiredragonPrivateContainer(): Container;
            createFiredragonPrivateContainer(): Container;
        };
        _toIdentity(container: Container): any;
        ensureDataReady(): void;
        saveSoon(): void;
        getIdentityObserverOutput(identity: any): unknown & nsISupports;
        countContainerTabs(userContextId: number): number;
        closeContainerTabs(userContextId: number): Promise<void>;
    };
};

ChromeUtils.defineESModuleGetters(lazy, {
    ContextualIdentityService: 'moz-src:///toolkit/components/contextualidentity/ContextualIdentityService.sys.mjs',
});

declare global {
    interface XULBrowserElement extends XULElement, nsIWebNavigation {
        [key: string]: any;
    }
}

export const PrivateContainer = new (class {
    public readonly userContextId: number;

    public additionalUsages: number = 0;

    constructor() {
        lazy.ContextualIdentityService.ensureDataReady();

        this.userContextId = this.getOrCreatePrivateContainer().userContextId;
    }

    disableBrowserHistory(browser: XULBrowserElement) {
        browser.setAttribute('disablehistory', 'true');
        browser.setAttribute('disableglobalhistory', 'true');

        browser.disableGlobalHistory?.();
        browser.docShell && (browser.docShell.useGloablHistory = false);
        browser.browsingContext && (browser.browsingContext.useGloablHistory = true);
    }

    closeTabs({ gBrowser }: WindowProxy) {
        gBrowser.removeTabs(gBrowser.tabs.filter((tab: any) => tab.userContextId === this.userContextId));
    }

    isInUse(): boolean {
        return lazy.ContextualIdentityService.countContainerTabs(this.userContextId) + this.additionalUsages > 0;
    }

    maybeClearData() {
        if (!this.isInUse()) {
            Services.clearData.deleteDataFromOriginAttributesPattern({
                userContextId: this.userContextId,
            });
        }
    }

    private getOrCreatePrivateContainer(): Container {
        return lazy.ContextualIdentityService._store.getFiredragonPrivateContainer() ?? this.createPrivateContainer();
    }

    private createPrivateContainer(): Container {
        const privateContainer = lazy.ContextualIdentityService._store.createFiredragonPrivateContainer();
        lazy.ContextualIdentityService.saveSoon();
        Services.obs.notifyObservers(
            lazy.ContextualIdentityService.getIdentityObserverOutput(
                lazy.ContextualIdentityService._toIdentity(privateContainer),
            ),
            'contextual-identity-created',
        );
        return privateContainer;
    }
})();
