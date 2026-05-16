// =============================================================================
// src/lib/category-data.ts
// Static data: category tags (all DramaBox genres in English) and
// a pool of mock dramas used to populate the category browse page.
// Replace CATEGORY_DRAMAS entries with real API data in production.
// =============================================================================

import type { CategoryTag, CategoryDrama } from "@/types/category";

// ─── Category Tags ────────────────────────────────────────────────────────────
// Sourced from DramaBox browse page, all labels in English.

export const CATEGORY_TAGS: readonly CategoryTag[] = [
  { id: "all",                 label: "All"                 },
  { id: "romance",             label: "Romance"             },
  { id: "revenge",             label: "Revenge"             },
  { id: "werewolves",          label: "Werewolves"          },
  { id: "avenge",              label: "Avenge"              },
  { id: "divine-tycoon",       label: "Divine Tycoon"       },
  { id: "love-triangle",       label: "Love Triangle"       },
  { id: "paranormal",          label: "Paranormal"          },
  { id: "sudden-wealth",       label: "Sudden Wealth"       },
  { id: "underdog-rise",       label: "Underdog Rise"       },
  { id: "son-in-law",          label: "Son-in-Law"          },
  { id: "secret-identity",     label: "Secret Identity"     },
  { id: "second-chance-love",  label: "Second-chance Love"  },
  { id: "comedy",              label: "Comedy"              },
  { id: "marriage",            label: "Marriage"            },
  { id: "mafia",               label: "Mafia"               },
  { id: "influencer",          label: "Influencer"          },
  { id: "forbidden-love",      label: "Forbidden Love"      },
  { id: "strong-female-lead",  label: "Strong Female Lead"  },
  { id: "ceo",                 label: "CEO"                 },
  { id: "marriage-before-love",label: "Marriage Before Love"},
  { id: "fantasy",             label: "Fantasy"             },
  { id: "soulmate",            label: "Soulmate"            },
  { id: "trending",            label: "Trending"            },
  { id: "concealed-identity",  label: "Concealed Identity"  },
  { id: "counterattack",       label: "Counterattack"       },
  { id: "sweet-love",          label: "Sweet Love"          },
  { id: "suspense",            label: "Suspense"            },
  { id: "betrayal",            label: "Betrayal"            },
  { id: "urban",               label: "Urban"               },
  { id: "turbulent-love",      label: "Turbulent Love"      },
  { id: "werewolf",            label: "Werewolf"            },
  { id: "super-power",         label: "Super Power"         },
  { id: "enemies-to-lovers",   label: "Enemies to Lovers"   },
  { id: "billionaire",         label: "Billionaire"         },
  { id: "alternative-history", label: "Alternative History" },
  { id: "badboy",              label: "Badboy"              },
  { id: "rebirth",             label: "Rebirth"             },
  { id: "small-potato",        label: "Small Potato"        },
  { id: "contract-lover",      label: "Contract Lover"      },
  { id: "toxic-love",          label: "Toxic Love"          },
  { id: "wealthy",             label: "Wealthy"             },
  { id: "humor",               label: "Humor"               },
  { id: "misunderstanding",    label: "Misunderstanding"    },
  { id: "true-love",           label: "True Love"           },
  { id: "comeback",            label: "Comeback"            },
  { id: "toxic-relationship",  label: "Toxic Relationship"  },
  { id: "contract-marriage",   label: "Contract Marriage"   },
  { id: "family",              label: "Family"              },
  { id: "time-travel",         label: "Time Travel"         },
  { id: "bitter-love",         label: "Bitter Love"         },
  { id: "destiny",             label: "Destiny"             },
  { id: "twisted",             label: "Twisted"             },
  { id: "action",              label: "Action"              },
  { id: "historical",          label: "Historical"          },
  { id: "thriller",            label: "Thriller"            },
] as const;

// ─── Gradient Placeholders ────────────────────────────────────────────────────
// Warm orange/amber palette, consistent with brand identity.

export const THUMBNAIL_GRADIENTS = [
  "linear-gradient(160deg, #7c3a0a 0%, #431407 50%, #1a0a04 100%)",
  "linear-gradient(160deg, #92400e 0%, #78350f 50%, #1c0f06 100%)",
  "linear-gradient(160deg, #ea6c08 0%, #7c3a0a 50%, #2d1106 100%)",
  "linear-gradient(160deg, #b45309 0%, #451a03 50%, #1a0906 100%)",
  "linear-gradient(160deg, #d97706 0%, #92400e 50%, #1c0e04 100%)",
  "linear-gradient(160deg, #c2410c 0%, #7c2d12 50%, #1c0a04 100%)",
  "linear-gradient(160deg, #f59e0b 0%, #b45309 50%, #1c0e04 100%)",
  "linear-gradient(160deg, #78350f 0%, #3b1507 50%, #0d0906 100%)",
  "linear-gradient(160deg, #9a3412 0%, #450a0a 50%, #0d0606 100%)",
  "linear-gradient(160deg, #a16207 0%, #4a2709 50%, #0f0b04 100%)",
  "linear-gradient(160deg, #b45309 0%, #6b2d0e 50%, #160a04 100%)",
  "linear-gradient(160deg, #ca8a04 0%, #92400e 50%, #1a0e04 100%)",
];

// ─── Drama Pool ───────────────────────────────────────────────────────────────
// 60+ mock dramas covering all category tags.
// Add real entries or fetch from API when integrating a backend.

export const CATEGORY_DRAMAS: readonly CategoryDrama[] = [
  // Romance
  { id: "c-001", title: "Honey, Guess Who's the REAL BOSS",         thumbnail: "", episodes: 64, genre: ["Romance", "Drama"],     rating: "16+", isExclusive: true,  badge: "🔥 Hot"       },
  { id: "c-002", title: "Reborn To Love Alpha King",                  thumbnail: "", episodes: 61, genre: ["Fantasy", "Romance"],   rating: "16+", isExclusive: true                         },
  { id: "c-003", title: "No Escape From The Mafia King's Embrace",   thumbnail: "", episodes: 54, genre: ["Thriller", "Romance"],  rating: "18+", isExclusive: true,  badge: "🆕 New"       },
  { id: "c-004", title: "House Husband Supreme",                      thumbnail: "", episodes: 57, genre: ["Comedy", "Romance"],    rating: "13+", isExclusive: true                         },
  { id: "c-005", title: "I'll Be Better Without You",                 thumbnail: "", episodes: 56, genre: ["Drama", "Romance"],     rating: "16+", isExclusive: true                         },
  { id: "c-006", title: "Kissing the Wrong Brother",                  thumbnail: "", episodes: 56, genre: ["Romance", "Comedy"],    rating: "16+", isExclusive: true,  badge: "⭐ Top 10"    },
  { id: "c-007", title: "The Divorced Billionaire Heiress",           thumbnail: "", episodes: 75, genre: ["Romance", "Drama"],     rating: "16+", isExclusive: false, badge: "#1"           },
  { id: "c-008", title: "Pursuit of Jade",                            thumbnail: "", episodes: 40, genre: ["Historical", "Romance"],rating: "13+", isExclusive: false, badge: "#2"           },
  { id: "c-009", title: "Can This Love Be Translated",                thumbnail: "", episodes: 32, genre: ["Romance", "Comedy"],    rating: "13+", isExclusive: false                        },
  { id: "c-010", title: "The Tale of Lady Ok",                        thumbnail: "", episodes: 48, genre: ["Historical", "Drama"],  rating: "16+", isExclusive: false                        },
  { id: "c-011", title: "Undercover Miss Hong",                       thumbnail: "", episodes: 36, genre: ["Thriller", "Romance"],  rating: "16+", isExclusive: false                        },
  { id: "c-012", title: "Alchemy of Souls",                           thumbnail: "", episodes: 66, genre: ["Fantasy", "Action"],    rating: "18+", isExclusive: false                        },

  // Billionaire / CEO / Sudden Wealth
  { id: "c-013", title: "Brother's Rival, My Secret Lover",          thumbnail: "", episodes: 50, genre: ["Romance", "CEO"],       rating: "16+", isExclusive: true,  badge: "Exclusive"    },
  { id: "c-014", title: "Seven Nights to Seduce a Billionaire",       thumbnail: "", episodes: 52, genre: ["Billionaire", "Romance"],rating:"18+", isExclusive: false                        },
  { id: "c-015", title: "The CEO's Hidden Heiress",                   thumbnail: "", episodes: 48, genre: ["CEO", "Romance"],       rating: "16+", isExclusive: true                         },
  { id: "c-016", title: "Marry Me, Mr. Billionaire",                  thumbnail: "", episodes: 60, genre: ["Billionaire", "Comedy"],rating: "13+", isExclusive: false, badge: "🔥 Hot"       },
  { id: "c-017", title: "Contract Wife of the Cold CEO",              thumbnail: "", episodes: 44, genre: ["Contract Marriage","CEO"],rating:"16+",isExclusive: true                         },
  { id: "c-018", title: "Sudden Riches, Sudden Love",                 thumbnail: "", episodes: 38, genre: ["Sudden Wealth","Romance"],rating:"13+",isExclusive: false                        },

  // Mafia / Thriller
  { id: "c-019", title: "Mafia's Good Girl",                          thumbnail: "", episodes: 61, genre: ["Mafia", "Romance"],     rating: "18+", isExclusive: true,  badge: "💎 Hidden Gem"},
  { id: "c-020", title: "Twin Deception: Mafia's True Bride",         thumbnail: "", episodes: 60, genre: ["Mafia", "Thriller"],    rating: "18+", isExclusive: false                        },
  { id: "c-021", title: "The Bodyguard's Secret",                     thumbnail: "", episodes: 45, genre: ["Thriller", "Action"],   rating: "16+", isExclusive: true                         },
  { id: "c-022", title: "My Secret Agent Husband",                    thumbnail: "", episodes: 57, genre: ["Action", "Romance"],    rating: "16+", isExclusive: true,  badge: "💎 Hidden Gem"},
  { id: "c-023", title: "Shadow Queen",                               thumbnail: "", episodes: 50, genre: ["Thriller", "Drama"],    rating: "18+", isExclusive: false                        },

  // Fantasy / Paranormal / Rebirth
  { id: "c-024", title: "The Returned Luna",                          thumbnail: "", episodes: 38, genre: ["Fantasy", "Romance"],   rating: "16+", isExclusive: false                        },
  { id: "c-025", title: "A Rogue Becomes Luna",                       thumbnail: "", episodes: 40, genre: ["Fantasy", "Romance"],   rating: "16+", isExclusive: false                        },
  { id: "c-026", title: "The City of Eden",                           thumbnail: "", episodes: 30, genre: ["Fantasy", "Action"],    rating: "13+", isExclusive: false                        },
  { id: "c-027", title: "Revenge After Centuries",                    thumbnail: "", episodes: 44, genre: ["Paranormal", "Romance"],rating: "16+", isExclusive: false, badge: "🆕 New"       },
  { id: "c-028", title: "Reborn as the Dragon Queen",                 thumbnail: "", episodes: 55, genre: ["Rebirth", "Fantasy"],   rating: "16+", isExclusive: true                         },
  { id: "c-029", title: "Back to You: A Second Chance",               thumbnail: "", episodes: 42, genre: ["Rebirth", "Romance"],   rating: "13+", isExclusive: false                        },
  { id: "c-030", title: "The Immortal's Bride",                       thumbnail: "", episodes: 68, genre: ["Fantasy", "Romance"],   rating: "16+", isExclusive: true,  badge: "🔥 Hot"       },

  // Historical / Time Travel
  { id: "c-031", title: "The Eyes That See Beyond",                   thumbnail: "", episodes: 79, genre: ["Historical", "Drama"],  rating: "16+", isExclusive: false                        },
  { id: "c-032", title: "Real Daughter Returns: Cutting Ties",        thumbnail: "", episodes: 65, genre: ["Historical", "Drama"],  rating: "16+", isExclusive: false                        },
  { id: "c-033", title: "Reborn with Three Wives",                    thumbnail: "", episodes: 90, genre: ["Time Travel", "Comedy"],rating: "13+", isExclusive: true                         },
  { id: "c-034", title: "Empress of the Lost Dynasty",                thumbnail: "", episodes: 72, genre: ["Historical", "Romance"],rating: "16+", isExclusive: false, badge: "⭐ Top 10"    },
  { id: "c-035", title: "The General's Forbidden Wife",               thumbnail: "", episodes: 58, genre: ["Historical", "Romance"],rating: "16+", isExclusive: true                         },
  { id: "c-036", title: "Swords & Silk",                              thumbnail: "", episodes: 46, genre: ["Historical", "Action"], rating: "16+", isExclusive: false                        },

  // Family / Drama
  { id: "c-037", title: "Daddy Mommy Don't Divorce",                  thumbnail: "", episodes: 58, genre: ["Family", "Drama"],      rating: "13+", isExclusive: true                         },
  { id: "c-038", title: "The Deal with Love",                         thumbnail: "", episodes: 51, genre: ["Romance", "Drama"],     rating: "13+", isExclusive: false                        },
  { id: "c-039", title: "Framed for Murder, I Livestream the Truth",  thumbnail: "", episodes: 60, genre: ["Thriller", "Drama"],    rating: "16+", isExclusive: true                         },
  { id: "c-040", title: "The Girl in a Man's Office",                 thumbnail: "", episodes: 50, genre: ["Comedy", "Romance"],    rating: "13+", isExclusive: false                        },

  // Action / Super Power
  { id: "c-041", title: "The Invincible Legend",                      thumbnail: "", episodes: 94, genre: ["Action", "Fantasy"],    rating: "16+", isExclusive: false, badge: "#3"           },
  { id: "c-042", title: "Iron Fist CEO",                              thumbnail: "", episodes: 62, genre: ["Action", "CEO"],        rating: "16+", isExclusive: true                         },
  { id: "c-043", title: "Super Mom Saves the Day",                    thumbnail: "", episodes: 35, genre: ["Super Power", "Comedy"],rating: "13+", isExclusive: false                        },
  { id: "c-044", title: "Awakened: The Last Guardian",                thumbnail: "", episodes: 80, genre: ["Super Power", "Action"],rating: "16+", isExclusive: true,  badge: "🆕 New"       },

  // Werewolf / Paranormal
  { id: "c-045", title: "The Alpha's Rejected Luna",                  thumbnail: "", episodes: 58, genre: ["Werewolves", "Romance"],rating: "16+", isExclusive: false                        },
  { id: "c-046", title: "Beneath the Full Moon",                      thumbnail: "", episodes: 42, genre: ["Werewolf", "Romance"],  rating: "18+", isExclusive: true                         },
  { id: "c-047", title: "Blood Bond",                                 thumbnail: "", episodes: 36, genre: ["Paranormal", "Action"], rating: "18+", isExclusive: false                        },

  // Second-chance / Underdog / Counterattack
  { id: "c-048", title: "The Comeback Queen",                         thumbnail: "", episodes: 48, genre: ["Comeback", "Romance"],  rating: "13+", isExclusive: false                        },
  { id: "c-049", title: "Small Town Girl, Big City Love",             thumbnail: "", episodes: 40, genre: ["Small Potato","Romance"],rating:"13+", isExclusive: false                        },
  { id: "c-050", title: "Rise of the Underdog Wife",                  thumbnail: "", episodes: 54, genre: ["Underdog Rise","Drama"],rating: "16+", isExclusive: true,  badge: "🔥 Hot"       },
  { id: "c-051", title: "Counterattack of the Abandoned Bride",       thumbnail: "", episodes: 60, genre: ["Counterattack","Romance"],rating:"16+",isExclusive: true                         },
  { id: "c-052", title: "Second Chance at First Love",                thumbnail: "", episodes: 44, genre: ["Second-chance Love","Romance"],rating:"13+",isExclusive:false                    },

  // Enemies to Lovers / Contract Marriage
  { id: "c-053", title: "Enemies in the Boardroom",                   thumbnail: "", episodes: 50, genre: ["Enemies to Lovers","CEO"],rating:"16+",isExclusive: true                         },
  { id: "c-054", title: "Fake Marriage, Real Feelings",               thumbnail: "", episodes: 48, genre: ["Contract Marriage","Romance"],rating:"13+",isExclusive:false,badge:"💎 Hidden Gem"},
  { id: "c-055", title: "The Convenient Husband",                     thumbnail: "", episodes: 45, genre: ["Contract Marriage","Comedy"],rating:"13+",isExclusive:false                       },

  // Humor / Comedy
  { id: "c-056", title: "My Clumsy Cinderella",                       thumbnail: "", episodes: 30, genre: ["Comedy", "Romance"],    rating: "13+", isExclusive: false                        },
  { id: "c-057", title: "The Worst Roommate Ever",                    thumbnail: "", episodes: 28, genre: ["Humor", "Romance"],     rating: "13+", isExclusive: false, badge: "🆕 New"       },

  // Twisted / Betrayal / Toxic
  { id: "c-058", title: "Poison & Petals",                            thumbnail: "", episodes: 52, genre: ["Twisted", "Drama"],     rating: "18+", isExclusive: true                         },
  { id: "c-059", title: "Betrayed by My Soulmate",                    thumbnail: "", episodes: 46, genre: ["Betrayal", "Drama"],    rating: "16+", isExclusive: false                        },
  { id: "c-060", title: "Love Me or Lose Me",                         thumbnail: "", episodes: 38, genre: ["Toxic Love", "Drama"],  rating: "18+", isExclusive: false                        },

  // Destiny / True Love / Soulmate
  { id: "c-061", title: "Written in the Stars",                       thumbnail: "", episodes: 44, genre: ["Destiny", "Romance"],   rating: "13+", isExclusive: false                        },
  { id: "c-062", title: "The Other Half of My Soul",                  thumbnail: "", episodes: 56, genre: ["Soulmate", "Fantasy"],  rating: "16+", isExclusive: true,  badge: "⭐ Top 10"    },
  { id: "c-063", title: "True Love Never Fades",                      thumbnail: "", episodes: 50, genre: ["True Love", "Drama"],   rating: "13+", isExclusive: false                        },

  // Divine Tycoon / Alternate History / Urban
  { id: "c-064", title: "The Urban God of Business",                  thumbnail: "", episodes: 88, genre: ["Urban", "Drama"],       rating: "16+", isExclusive: false                        },
  { id: "c-065", title: "Divine Merchant: Rise to the Top",           thumbnail: "", episodes: 76, genre: ["Divine Tycoon","Drama"],rating: "16+", isExclusive: false, badge: "#4"           },
  { id: "c-066", title: "Alternate Empress",                          thumbnail: "", episodes: 60, genre: ["Alternative History","Fantasy"],rating:"16+",isExclusive:true                     },

  // Influencer / Modern
  { id: "c-067", title: "10M Followers Can't Be Wrong",               thumbnail: "", episodes: 32, genre: ["Influencer","Comedy"],  rating: "13+", isExclusive: false                        },
  { id: "c-068", title: "Viral: My Fake Boyfriend",                   thumbnail: "", episodes: 36, genre: ["Influencer","Romance"], rating: "13+", isExclusive: false, badge: "🔥 Hot"       },

  // Forbidden Love / Son-in-Law / Secret Identity
  { id: "c-069", title: "Love Across the Forbidden Wall",             thumbnail: "", episodes: 54, genre: ["Forbidden Love","Romance"],rating:"16+",isExclusive:false                        },
  { id: "c-070", title: "The Secret Son-in-Law",                      thumbnail: "", episodes: 62, genre: ["Son-in-Law","Drama"],   rating: "16+", isExclusive: true                         },
  { id: "c-071", title: "Double Identity: The Hidden Prince",         thumbnail: "", episodes: 70, genre: ["Secret Identity","Action"],rating:"16+",isExclusive:true,  badge:"💎 Hidden Gem" },
  { id: "c-072", title: "My Husband's Other Face",                    thumbnail: "", episodes: 48, genre: ["Concealed Identity","Thriller"],rating:"18+",isExclusive:false                   },
] as const;

// ─── Filtering Helper ─────────────────────────────────────────────────────────

/**
 * Returns dramas matching the given category tag.
 * Uses case-insensitive substring match against genre array.
 * Falls back to full list when tagId is "all".
 */
export function filterDramasByTag(tagId: string): CategoryDrama[] {
  if (tagId === "all") return [...CATEGORY_DRAMAS];

  const tag = CATEGORY_TAGS.find((t) => t.id === tagId);
  if (!tag) return [...CATEGORY_DRAMAS];

  const label = tag.label.toLowerCase();
  return CATEGORY_DRAMAS.filter((d) =>
    d.genre.some((g) => g.toLowerCase().includes(label))
  );
}