"use strict";

const SUBJECTS = [
  {
    id: "programming", name: "Intro to Programming", symbol: "&lt;/&gt;", tone: "rose",
    description: "Trace Python code and practice variables, loops, functions, and lists.",
    tags: ["Python 3", "Code tracing"],
    questions: [
      ["What is the output of print(2 + 3 * 4)?", ["20", "14", "24", "11"], 1, "Multiplication runs before addition. Python evaluates 3 * 4 first, then adds 2."],
      ["What is the value of x after these two lines run?", ["3", "77", "7", "10"], 3, "The right side of x = x + 3 uses the old value, 7. The assignment stores the new value, 10.", "x = 7\nx = x + 3"],
      ["Which numbers does list(range(1, 5)) produce?", ["[1, 2, 3, 4]", "[1, 2, 3, 4, 5]", "[0, 1, 2, 3, 4]", "[0, 1, 2, 3, 4, 5]"], 0, "range includes its start and excludes its stop, so it ends at 4."],
      ["What does this code print?", ["4", "5", "6", "7"], 2, "The loop accumulates 1 + 2 + 3. range(1, 4) stops before 4.", "total = 0\nfor n in range(1, 4):\n    total += n\nprint(total)"],
      ["What is the result of ['red', 'gold', 'black'][1]?", ["'gold'", "'red'", "'black'", "IndexError"], 0, "Python uses zero-based indexing. Index 1 selects the second element."],
      ["Which operator tests whether two values are equal in Python?", ["=", "!=", "==", "=>"], 2, "The == operator compares values. A single = assigns a value."],
      ["What does this code print?", ["6", "None", "5", "25"], 3, "square returns its argument multiplied by itself. The caller passes 5 and prints 25.", "def square(n):\n    return n * n\n\nprint(square(5))"],
      ["What does len(['a', 'bb', 'ccc']) return?", ["6", "3", "2", "4"], 1, "len counts the three list elements. It does not count characters inside their strings."],
      ["What type does input() return in Python 3?", ["int", "bool", "float", "str"], 3, "input() returns text as a string. Use int(...) to convert suitable numeric text to an integer."],
      ["What is the value of True and not True?", ["False", "True", "None", "Invalid syntax"], 0, "not True evaluates to False, so the expression becomes True and False."],
      ["What is printed by this code?", ["[1, 2]", "[3, 1, 2]", "[1, 2, 3]", "None"], 2, "append adds an item to the end of the existing list. print(items) shows the updated list.", "items = [1, 2]\nitems.append(3)\nprint(items)"],
      ["Which error does int('cat') raise?", ["IndexError", "ValueError", "ZeroDivisionError", "NameError"], 1, "'cat' is a permitted argument type for int, but its text cannot be parsed as a base-10 integer."]
    ]
  },
  {
    id: "networking", name: "Networking", symbol: "⌘", tone: "blue",
    description: "Review network layers, addressing, and common Internet protocols.",
    tags: ["OSI model", "Protocols"],
    questions: [
      ["Which OSI layer sends raw bits as signals across a medium?", ["Network", "Transport", "Data Link", "Physical"], 3, "The Physical layer covers signaling and transmission of bits over a medium."],
      ["Which protocol resolves a domain name to IP address records?", ["DNS", "DHCP", "SSH", "SMTP"], 0, "DNS can look up A and AAAA records, which contain IPv4 and IPv6 addresses respectively."],
      ["How many bits are in an IPv4 address?", ["16", "64", "32", "128"], 2, "IPv4 has four 8-bit octets, for a total of 32 bits."],
      ["Which transport protocol provides an ordered, reliable byte stream?", ["UDP", "TCP", "IP", "ARP"], 1, "TCP uses sequence numbers, acknowledgments, and retransmissions to present an ordered byte stream."],
      ["What does an Ethernet switch normally look at when forwarding a known unicast frame?", ["Destination MAC address", "Destination TCP port", "Source DNS name", "Source UDP port"], 0, "A switch uses the frame's destination MAC address to look up the outgoing port in its forwarding table."],
      ["What is the role of a host's default gateway?", ["Assign the host's MAC address", "Resolve every DNS lookup", "Encrypt all Ethernet frames", "Forward packets for destinations without a more specific route"], 3, "The default gateway is the next-hop router used when no more specific route matches."],
      ["Which protocol can automatically lease IPv4 settings to a host?", ["HTTPS", "DHCP", "ICMP", "ARP"], 1, "DHCP can lease an IPv4 address and provide settings such as the subnet mask and default gateway."],
      ["What protocol carries the echo requests used by IPv4 ping?", ["TCP", "HTTP", "ICMP", "DNS"], 2, "IPv4 ping commonly sends ICMP Echo Request messages and listens for Echo Replies."],
      ["By default, what port does an https:// URL use when it omits a port?", ["21", "53", "80", "443"], 3, "443 is the default port for the HTTPS URI scheme."],
      ["In a /24 IPv4 network, how many bits belong to the network prefix?", ["24", "8", "32", "4"], 0, "The slash notation gives the prefix length. With /24, the first 24 bits form the prefix."],
      ["What does ARP typically discover on a local IPv4 Ethernet link?", ["The default DNS domain", "The MAC address associated with a next-hop IPv4 address", "The TLS version of a server", "The TCP port of a router"], 1, "ARP maps a local next-hop IPv4 address to a link-layer address such as an Ethernet MAC address."],
      ["How many bits are in an IPv6 address?", ["32", "64", "128", "256"], 2, "Each of the eight full hexadecimal groups represents 16 bits, for a total of 128 bits."]
    ]
  },
  {
    id: "discrete", name: "Discrete Mathematics", symbol: "Σ", tone: "gold",
    description: "Build confidence with logic, sets, counting, and proof fundamentals.",
    tags: ["Logic", "Counting"],
    questions: [
      ["When is the implication p → q false?", ["When p is false and q is false", "When p is true and q is false", "When p is false and q is true", "When p and q are both true"], 1, "The only false row is a true premise followed by a false conclusion."],
      ["Which is logically equivalent to ¬(p ∧ q)?", ["¬p ∧ ¬q", "p ∨ q", "p ∧ ¬q", "¬p ∨ ¬q"], 3, "De Morgan’s law reverses the conjunction to a disjunction when negating both inputs."],
      ["If A = {1, 2, 3} and B = {2, 4}, what is A ∩ B?", ["{2}", "{1, 3, 4}", "{1, 2, 3, 4}", "∅"], 0, "Intersection keeps only elements in both sets. Only 2 is in both A and B."],
      ["How many subsets does a set with 4 distinct elements have?", ["4", "8", "16", "24"], 2, "Each element has two choices, included or excluded. The product is 2⁴ = 16, including the empty set."],
      ["How many ways can you choose 2 students from 5 when order does not matter?", ["5", "20", "25", "10"], 3, "There are 5 × 4 ordered pairs. Divide by 2 for the two orders of each pair to get 10."],
      ["What is the contrapositive of p → q?", ["q → p", "¬q → ¬p", "¬p → ¬q", "q → ¬p"], 1, "Reverse the implication and negate both statements. The contrapositive is equivalent to the original implication."],
      ["What is the negation of 'Every file is backed up'?", ["No files are backed up", "Every file is backed up twice", "At least one file is not backed up", "At least one file is backed up"], 2, "A single exception makes a universal statement false. Negating 'every' gives 'at least one' with a negated predicate."],
      ["How many arrangements are there of 3 distinct books in a row?", ["6", "3", "9", "27"], 0, "There are 3 choices for the first slot, 2 for the second, and 1 for the last. Multiply to get 6."],
      ["Which is a counterexample to 'All prime numbers are odd'?", ["1", "3", "9", "2"], 3, "The number 2 is prime and even, so the universal claim is false."],
      ["For nonempty sets A and B, what does it mean for a function f: A → B to be injective?", ["Every element of B is used", "The sets A and B must be identical", "Different inputs always have different outputs", "Every input has two outputs"], 2, "An injective function never maps two distinct inputs to the same output. Surjectivity is the condition about using every element of B."],
      ["What is 17 mod 5?", ["2", "3", "5", "12"], 0, "Dividing 17 by 5 gives quotient 3 and remainder 2, so 17 mod 5 is 2."],
      ["If 13 students are grouped by birth month, what must be true?", ["One month has at least 3 birthdays", "At least one month has 2 or more birthdays", "Every month has at least one birthday", "Exactly 2 months have repeated birthdays"], 1, "There are 12 months for 13 students. The pigeonhole principle guarantees at least one repeated month."]
    ]
  }
];
