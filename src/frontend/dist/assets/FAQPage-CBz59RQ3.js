import { r as reactExports, j as jsxRuntimeExports, a as Search, L as Link, M as MessageCircle, m as ChevronDown } from "./index-D_1rkMg6.js";
import { B as Badge } from "./badge-BCu_QEmP.js";
import { B as Button } from "./button-CX314qqZ.js";
import { I as Input } from "./input-Cpdo9Wjq.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, P as PresenceContext, a as usePresence, b as useIsomorphicLayoutEffect, L as LayoutGroupContext, m as motion } from "./proxy-X2UQQK53.js";
import "./index-BJlNBuhl.js";
import "./utils-2v2HxlWs.js";
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
const FAQ_ITEMS = [
  {
    q: "How long does delivery take?",
    a: "We deliver within 3-7 working days for most locations across India. Metro cities typically receive orders in 3-4 days, while other areas may take 5-7 days.",
    category: "Delivery"
  },
  {
    q: "What are the shipping charges?",
    a: "Shipping is FREE on orders above ₹999. For orders below ₹999, a flat shipping fee of ₹50 is charged.",
    category: "Delivery"
  },
  {
    q: "Do you deliver pan-India?",
    a: "Yes! We deliver to all pin codes across India. Some remote areas may take additional time.",
    category: "Delivery"
  },
  {
    q: "What is your return policy?",
    a: "We offer a 7-day easy return policy. If you're not satisfied with your purchase, you can return it within 7 days of delivery for a full refund or exchange.",
    category: "Returns"
  },
  {
    q: "How do I initiate a return?",
    a: "Simply WhatsApp us with your order ID and reason for return. Our team will arrange a pickup within 24-48 hours.",
    category: "Returns"
  },
  {
    q: "Which items are non-returnable?",
    a: "Perishable items, personal care products (once opened), and customized items cannot be returned. All other products are covered under our return policy.",
    category: "Returns"
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and Cash on Delivery (COD).",
    category: "Payment"
  },
  {
    q: "Is Cash on Delivery (COD) available?",
    a: "Yes! COD is available across India. Please keep exact change ready at the time of delivery.",
    category: "Payment"
  },
  {
    q: "Are my payment details secure?",
    a: "Yes, all transactions are 100% secure and encrypted. We never store your payment details.",
    category: "Payment"
  },
  {
    q: "Are your products genuine and of good quality?",
    a: "Absolutely! We source all products from verified suppliers. Each product goes through quality checks before being listed on our platform.",
    category: "Products"
  },
  {
    q: "How do I know if a product is in stock?",
    a: "Each product page shows the current stock status (In Stock / Low Stock / Out of Stock). We update this in real-time.",
    category: "Products"
  },
  {
    q: "Can I change or cancel my order?",
    a: "Orders can be cancelled or modified within 2 hours of placing them. After that, contact our WhatsApp support for assistance.",
    category: "Products"
  }
];
const TABS = [
  "All",
  "Delivery",
  "Returns",
  "Payment",
  "Products",
  "Account"
];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45, delay }
});
function AccordionItem({
  item,
  isOpen,
  onToggle,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      ...fadeUp(index * 0.04),
      className: "border border-border rounded-xl overflow-hidden bg-card shadow-card",
      "data-ocid": `faq.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: onToggle,
            type: "button",
            "aria-expanded": isOpen,
            className: "w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-muted/40 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
            "data-ocid": `faq.toggle.${index + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground text-sm md:text-base leading-snug pr-2", children: item.q }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChevronDown,
                {
                  className: `w-5 h-5 flex-shrink-0 text-accent transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { height: 0, opacity: 0 },
            animate: { height: "auto", opacity: 1 },
            exit: { height: 0, opacity: 0 },
            transition: { duration: 0.3, ease: "easeInOut" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pb-5 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed pt-4", children: item.a }) })
          },
          "content"
        ) })
      ]
    }
  );
}
function FAQPage() {
  const [activeTab, setActiveTab] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [openIndex, setOpenIndex] = reactExports.useState(null);
  const filtered = reactExports.useMemo(() => {
    const q = search.toLowerCase().trim();
    return FAQ_ITEMS.filter((item) => {
      const matchCat = activeTab === "All" || item.category === activeTab;
      const matchSearch = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeTab, search]);
  function handleTabChange(tab) {
    setActiveTab(tab);
    setOpenIndex(null);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-body", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-foreground text-background py-16 md:py-24 text-center relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-10 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-accent blur-3xl" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-3xl mx-auto px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "mb-4 border-accent text-accent bg-accent/10 text-xs tracking-widest uppercase px-4 py-1",
            children: "Help Center"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.h1,
          {
            ...fadeUp(0.1),
            className: "text-4xl md:text-5xl font-bold mb-6",
            children: [
              "Frequently Asked ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "Questions" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp(0.2), className: "relative max-w-lg mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-background/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: search,
              onChange: (e) => {
                setSearch(e.target.value);
                setOpenIndex(null);
              },
              placeholder: "Search your question...",
              "data-ocid": "faq.search_input",
              className: "pl-12 bg-background/10 border-background/20 text-background placeholder:text-background/50 focus-visible:ring-accent h-12 rounded-xl"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 sticky top-16 lg:top-20 z-10 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex overflow-x-auto scrollbar-hide gap-1 py-3", children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => handleTabChange(tab),
        "data-ocid": `faq.tab.${tab.toLowerCase()}`,
        className: `flex-shrink-0 px-5 py-2 rounded-lg text-sm font-semibold transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${activeTab === tab ? "bg-foreground text-background shadow-card" : "text-muted-foreground hover:text-foreground hover:bg-card"}`,
        children: tab
      },
      tab
    )) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4", children: filtered.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: filtered.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccordionItem,
      {
        item,
        isOpen: openIndex === i,
        onToggle: () => setOpenIndex(openIndex === i ? null : i),
        index: i
      },
      `${item.category}-${i}`
    )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        ...fadeUp(),
        className: "text-center py-16",
        "data-ocid": "faq.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-14 h-14 text-muted-foreground mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold text-foreground mb-2", children: "No results found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Try a different keyword or browse all categories." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: () => {
                setSearch("");
                setActiveTab("All");
              },
              className: "border-accent/40 text-accent hover:bg-accent/10",
              children: "Clear Search"
            }
          )
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 py-16 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        ...fadeUp(),
        className: "max-w-2xl mx-auto px-4 text-center",
        "data-ocid": "faq.cta_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold text-foreground mb-3", children: "Didn't find your answer?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Our team is ready to help you out personally." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                "data-ocid": "faq.contact_link",
                className: "bg-foreground hover:bg-foreground/90 text-background font-bold px-8 transition-smooth w-full sm:w-auto",
                children: "Contact Us"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "https://wa.me/91XXXXXXXXXX",
                target: "_blank",
                rel: "noopener noreferrer",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    "data-ocid": "faq.whatsapp_button",
                    className: "border-accent/50 text-accent hover:bg-accent/10 font-bold px-8 transition-smooth w-full sm:w-auto",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 mr-2" }),
                      "WhatsApp Us"
                    ]
                  }
                )
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
export {
  FAQPage as default
};
