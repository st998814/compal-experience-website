/**
 * Welcome banner for the CLI.
 * Portrait stylizes Steven's selfie: wide-brim sun hat, square glasses, patterned shirt.
 */

/** Shoulder-up portrait — hat brim wider than the head; glasses as dark blocks. */
export const STEVEN_PORTRAIT = [
  '          ______________________          ',
  '       .-\'                      \'-.       ',
  '     .\'      .--------------.      \'.     ',
  '    /      .\'                \'.      \\    ',
  '   |     /      __________      \\     |   ',
  '   |    |     /          \\     |    |   ',
  '   |    |    |  ########  |    |    |   ',
  '   |    |    |  ########  |    |    |   ',
  '   |    |     \\ __________/     |    |   ',
  '   |    |      |   ....   |      |    |   ',
  '   |    |      |  (\'\'\')  |      |    |   ',
  '   |    |      |   \'--\'   |      |    |   ',
  '   |    |       \\        /       |    |   ',
  '   |     \\       \'------\'       /     |   ',
  '   |      \'.                  .\'      |   ',
  '   |        \'-.____________.-\'        |   ',
  '   |       .-\'   /      \\   \'-.       |   ',
  '   |____.-\'     /  %%%%  \\     \'-.____|   ',
  '              .\'  %%%%%%  \'.              ',
  '             /_.-\'      \'-._\\             ',
]

/** Compact portrait for narrow / mobile terminals. */
export const STEVEN_PORTRAIT_COMPACT = [
  '       ________________       ',
  '     .-\'              \'-.     ',
  '    /    .----------.    \\    ',
  '   |   /   ______   \\   |   ',
  '   |  |   | #### |   |  |   ',
  '   |  |   | #### |   |  |   ',
  '   |  |    \\----/    |  |   ',
  '   |  |    | .. |    |  |   ',
  '   |  |    | \'\' |    |  |   ',
  '   |   \\    \'--\'    /   |   ',
  '   |    \'-.______.-\'    |   ',
  '   |__ .-\' / %% \\ \'-. __|   ',
  '      /_.-\' %%%% \'-._\\      ',
]

/**
 * Density sketch sampled from the selfie (Pillow → contrast map).
 * Reads as hat crown + dark frames + patterned shirt under the chin.
 */
export const STEVEN_PORTRAIT_DENSITY = [
  '         ............               ',
  '       ........                      ',
  '      ......        .-====-.        ',
  '     .....       .=*######*=.       ',
  '    ....        +##*******##+       ',
  '   ...         *#**#######**#*---   ',
  '  ..          *#*%@@@@@@@@%%@@@@@   ',
  '           .=#%@@@@@@@@@@%%@@@%%%   ',
  '        .=#%@@@@@%%%%%%%%%%%%%%@@   ',
  '       +%@@@%%%%%@%%%%######%%%@@   ',
  '      *@@%%%@@@@%%%##*++++*#%%%%%   ',
  '     .@%%%%@@@@@%%%%%%#**+***+=*%   ',
  '      %@@@@%%%##*++**##%##*%#+=+#   ',
  '       -+#%@%%*+*###+##+#*+*+=+=#   ',
  '          :++=++*++++#=:=+==++=-    ',
  '             :=+++++*=::..=++=-.    ',
  '             :-=+++*+++===-==-:.    ',
  '             :------===+=-::---.    ',
  '         .    .====**++++==++-:     ',
  '         :.    -======+++--:--:     ',
  '  ::::. .::::. :++++=-====---::%:   ',
  '  ====--:---+*+**=+*++==++=-:.-@=.  ',
  '        .:-+*##==*+**#%%#*+--=%*.   ',
]

export const NAME_BANNER = [
  '  ____  _                          __        __                 ',
  ' / ___|| |_ _____   _____ _ __     \\ \\      / /_ _ _ __   __ _  ',
  ' \\___ \\| __/ _ \\ \\ / / _ \\ \'_ \\     \\ \\ /\\ / / _` | \'_ \\ / _` | ',
  '  ___) | ||  __/\\ V /  __/ | | |     \\ V  V / (_| | | | | (_| | ',
  ' |____/ \\__\\___| \\_/ \\___|_| |_|      \\_/\\_/ \\__,_|_| |_|\\__, | ',
  '                                                        |___/  ',
]

export const NAME_BANNER_COMPACT = [
  '  ____  _                         ',
  ' / ___|| |_ _____   _____ _ __    ',
  ' \\___ \\| __/ _ \\ \\ / / _ \\ \'_ \\   ',
  '  ___) | ||  __/\\ V /  __/ | | |  ',
  ' |____/ \\__\\___| \\_/ \\___|_| |_|  ',
  '',
  ' __        __                 ',
  ' \\ \\      / /_ _ _ __   __ _  ',
  '  \\ \\ /\\ / / _` | \'_ \\ / _` | ',
  '   \\ V  V / (_| | | | | (_| | ',
  '    \\_/\\_/ \\__,_|_| |_|\\__, | ',
  '                       |___/  ',
]

/**
 * Desktop: line portrait (wide brim + square glasses from the selfie).
 * Narrow: compact variant. Density sketch kept for optional use.
 */
export function buildWelcomeBanner(compact = false): string[] {
  const portrait = compact ? STEVEN_PORTRAIT_COMPACT : STEVEN_PORTRAIT
  const name = compact ? NAME_BANNER_COMPACT : NAME_BANNER
  return [...portrait, '', ...name]
}
